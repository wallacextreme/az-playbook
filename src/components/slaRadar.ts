import { escapeHtml, formatCountdown } from '../core/formatters';
import { hydrateIcons, icon } from '../core/icons';
import { appState } from '../core/state';
import { refreshFollowUpsCache } from '../core/timers';
import { buildWhatsAppUrl } from '../core/whatsapp';
import { createFollowUp, updateFollowUpStatus } from '../db/repository';
import type { ActiveFollowUp, FollowUpType } from '../db/types';
import { openModal } from './modal';
import { showToast } from './toast';

const TYPE_META: Record<FollowUpType, { label: string; short: string; defaultMin: number }> = {
  SLA_WHATSAPP_3MIN: { label: 'SLA WhatsApp (3 min)', short: 'SLA Zap 3m', defaultMin: 3 },
  FOLLOWUP_ORCAMENTO_20MIN: { label: 'Follow-up Orçamento (20 min)', short: 'Follow-up 20m', defaultMin: 20 },
  ENTREGA_EM_ROTA: { label: 'Entrega em Rota', short: 'Entrega Rota', defaultMin: 45 },
};

export function openNewSlaModal(
  onCreated: () => void,
  prefill?: { clientName?: string; phone?: string; partSummary?: string; type?: FollowUpType },
): void {
  const client = appState.selectedClient;
  const initClient = prefill?.clientName ?? client?.name ?? '';
  const initPhone = prefill?.phone ?? client?.phone ?? '';
  const initPart = prefill?.partSummary ?? '';
  const initType: FollowUpType = prefill?.type ?? 'SLA_WHATSAPP_3MIN';

  openModal({
    title: 'Novo Alerta no Radar de SLAs',
    subtitle: 'Contagem regressiva em tempo real salva offline.',
    bodyHtml: `
      <form data-sla-form class="space-y-3.5">
        <div>
          <label class="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Tipo de SLA</label>
          <div class="grid grid-cols-1 gap-2 sm:grid-cols-3">
            ${(Object.keys(TYPE_META) as FollowUpType[])
              .map(
                (t) => `
                <label class="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-500/10 has-[:checked]:text-orange-600 dark:border-[#303949] dark:text-slate-200 dark:has-[:checked]:text-orange-300">
                  <input type="radio" name="type" value="${t}" data-default-min="${TYPE_META[t].defaultMin}" ${t === initType ? 'checked' : ''} class="accent-orange-500" />
                  <span>${TYPE_META[t].short}</span>
                </label>
              `,
              )
              .join('')}
          </div>
        </div>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Oficina / Cliente</label>
            <input type="text" name="clientName" value="${escapeHtml(initClient)}" placeholder="Ex: Oficina Progresso" class="az-input" required />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">WhatsApp (opcional)</label>
            <input type="tel" name="phone" value="${escapeHtml(initPhone)}" placeholder="11999999999" class="az-input" />
          </div>
        </div>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div class="sm:col-span-2">
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Peça / Resumo</label>
            <input type="text" name="partSummary" value="${escapeHtml(initPart)}" placeholder="Ex: Pastilha dianteira Onix 1.0" class="az-input" required />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Prazo (min)</label>
            <input type="number" name="minutes" min="1" max="240" value="${TYPE_META[initType].defaultMin}" class="az-input" required />
          </div>
        </div>
        <div class="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button type="button" data-sla-cancel class="az-btn-secondary">Cancelar</button>
          <button type="submit" class="az-btn-primary">
            ${icon('Timer', 'h-4 w-4')} Ativar Alerta SLA
          </button>
        </div>
      </form>
    `,
    onMount: (panel, close) => {
      const form = panel.querySelector<HTMLFormElement>('[data-sla-form]');
      const minInput = panel.querySelector<HTMLInputElement>('input[name="minutes"]');
      panel.querySelectorAll<HTMLInputElement>('input[name="type"]').forEach((radio) => {
        radio.addEventListener('change', () => {
          if (minInput && radio.dataset.defaultMin) {
            minInput.value = radio.dataset.defaultMin;
          }
        });
      });
      panel.querySelector('[data-sla-cancel]')?.addEventListener('click', close);
      form?.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const fd = new FormData(form);
        const type = String(fd.get('type') ?? 'SLA_WHATSAPP_3MIN') as FollowUpType;
        const clientName = String(fd.get('clientName') ?? '');
        const phone = String(fd.get('phone') ?? '');
        const partSummary = String(fd.get('partSummary') ?? '');
        const durationMinutes = Math.max(1, Number(fd.get('minutes') ?? TYPE_META[type].defaultMin));
        await createFollowUp({ clientName, phone, partSummary, type, durationMinutes });
        await refreshFollowUpsCache();
        close();
        showToast(`Alerta "${TYPE_META[type].short}" ativado (${durationMinutes} min).`, 'success');
        onCreated();
      });
    },
  });
}

function buildSlaMessage(item: ActiveFollowUp): string {
  if (item.type === 'FOLLOWUP_ORCAMENTO_20MIN') {
    return `E aí! Conseguiu confirmar o orçamento de *${item.partSummary}* pra ${item.clientName}? Nosso próximo motoboy já vai sair!`;
  }
  if (item.type === 'ENTREGA_EM_ROTA') {
    return `Olá! Passando pra confirmar a previsão de entrega de *${item.partSummary}* na ${item.clientName}. Qualquer urgência me chama aqui!`;
  }
  return `Já estou finalizando sua cotação de *${item.partSummary}* pra ${item.clientName}. Já te mando os valores em seguida!`;
}

export function renderSlaRadarHtml(items: ActiveFollowUp[]): string {
  const now = Date.now();
  const lateCount = items.filter((i) => i.deadlineAt <= now || i.status === 'ATRASADO').length;

  return `
    <section class="az-card p-4" aria-label="Radar de SLAs Ativos">
      <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <div class="flex h-8 w-8 items-center justify-center rounded-xl ${lateCount > 0 ? 'bg-red-500/20 text-red-500' : 'bg-orange-500/15 text-orange-500'}">
            ${icon('Timer', 'h-4 w-4')}
          </div>
          <div>
            <h2 class="text-sm font-bold text-slate-900 dark:text-slate-100">Radar de SLAs Ativos</h2>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">
              ${items.length === 0 ? 'Nenhum SLA pendente agora' : `${items.length} ativo(s)${lateCount > 0 ? ` • ${lateCount} atrasado(s)` : ''}`}
            </p>
          </div>
        </div>
        <button type="button" data-sla-new class="az-btn-primary !min-h-[40px] !px-3 !py-1.5 text-xs">
          ${icon('Plus', 'h-4 w-4')} Novo SLA
        </button>
      </div>

      ${
        items.length === 0
          ? `
            <div class="grid grid-cols-3 gap-2">
              <button type="button" data-sla-quick="SLA_WHATSAPP_3MIN" class="az-card-subtle flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-2 py-2 text-center transition hover:border-orange-500">
                <span class="text-xs font-bold text-orange-500">+ 3 min</span>
                <span class="text-[10px] text-slate-500 dark:text-slate-400">SLA Zap</span>
              </button>
              <button type="button" data-sla-quick="FOLLOWUP_ORCAMENTO_20MIN" class="az-card-subtle flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-2 py-2 text-center transition hover:border-orange-500">
                <span class="text-xs font-bold text-amber-500">+ 20 min</span>
                <span class="text-[10px] text-slate-500 dark:text-slate-400">Follow-up</span>
              </button>
              <button type="button" data-sla-quick="ENTREGA_EM_ROTA" class="az-card-subtle flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-2 py-2 text-center transition hover:border-orange-500">
                <span class="text-xs font-bold text-emerald-500">+ 45 min</span>
                <span class="text-[10px] text-slate-500 dark:text-slate-400">Entrega</span>
              </button>
            </div>
          `
          : `
            <div class="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              ${items
                .map((item) => {
                  const remainingMs = item.deadlineAt - now;
                  const isLate = remainingMs <= 0 || item.status === 'ATRASADO';
                  const isWarn = !isLate && remainingMs <= 60_000;
                  const meta = TYPE_META[item.type];
                  const waUrl = buildWhatsAppUrl(item.phone, buildSlaMessage(item));
                  return `
                    <article data-sla-card="${escapeHtml(item.id)}" class="flex flex-col justify-between gap-2 rounded-xl border p-3 transition ${
                      isLate
                        ? 'animate-crisis-pulse border-red-500 bg-red-500/10'
                        : isWarn
                          ? 'border-amber-500 bg-amber-500/10'
                          : 'border-slate-200 bg-slate-50 dark:border-[#2A3342] dark:bg-[#11151C]'
                    }">
                      <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0">
                          <div class="flex flex-wrap items-center gap-1.5">
                            <span class="text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">${escapeHtml(meta.short)}</span>
                            <span data-sla-status-badge="${escapeHtml(item.id)}" class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              isLate
                                ? 'bg-red-500/20 text-red-600 dark:text-red-300'
                                : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            }">${isLate ? 'ATRASADO' : 'NO PRAZO'}</span>
                          </div>
                          <p class="mt-1 truncate text-sm font-bold text-slate-900 dark:text-slate-100">${escapeHtml(item.clientName)}</p>
                          <p class="truncate text-xs text-slate-600 dark:text-slate-400">${escapeHtml(item.partSummary)}</p>
                        </div>
                        <div data-sla-countdown="${escapeHtml(item.id)}" class="shrink-0 rounded-lg bg-slate-900 px-2.5 py-1.5 font-mono text-sm font-bold tabular-nums text-white dark:bg-[#0B0E13]">
                          ${formatCountdown(remainingMs)}
                        </div>
                      </div>
                      <div class="flex items-center gap-2">
                        <button type="button" data-sla-done="${escapeHtml(item.id)}" class="az-btn-secondary flex-1 !min-h-[40px] !py-1.5 text-xs">
                          ${icon('Check', 'h-4 w-4 text-emerald-500')} Concluir
                        </button>
                        <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp !min-h-[40px] !px-3 !py-1.5 text-xs">
                          ${icon('MessageCircle', 'h-4 w-4')} Zap
                        </a>
                      </div>
                    </article>
                  `;
                })
                .join('')}
            </div>
          `
      }
    </section>
  `;
}

export function bindSlaRadarEvents(root: HTMLElement, onRefresh: () => void): void {
  root.querySelector('[data-sla-new]')?.addEventListener('click', () => {
    openNewSlaModal(onRefresh);
  });

  root.querySelectorAll<HTMLButtonElement>('[data-sla-quick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = (btn.dataset.slaQuick as FollowUpType) ?? 'SLA_WHATSAPP_3MIN';
      openNewSlaModal(onRefresh, { type });
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-sla-done]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.slaDone;
      if (!id) return;
      await updateFollowUpStatus(id, 'CONCLUIDO');
      await refreshFollowUpsCache();
      showToast('SLA concluído!', 'success');
      onRefresh();
    });
  });

  hydrateIcons(root);
}
