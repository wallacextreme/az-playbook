import { confirmDialog, openModal } from '../components/modal';
import { showToast } from '../components/toast';
import { createQuickCallExport, triggerJsonDownload } from '../core/comboSync';
import { escapeHtml, formatDuration, getTodayISO } from '../core/formatters';
import { hydrateIcons, icon } from '../core/icons';
import { interpolatePreviewHtml, interpolateText } from '../core/interpolator';
import { invalidateSearchIndex } from '../core/search';
import { appState, selectPriorityClient } from '../core/state';
import { startCallStepTimer, stopCallStepTimer } from '../core/timers';
import { buildWhatsAppUrl, copyToClipboard } from '../core/whatsapp';
import {
  createId,
  deleteCallScript,
  getAllCallScripts,
  getCallLogsByDate,
  getOrCreateComboConfig,
  saveCallLog,
  saveCallScript,
} from '../db/repository';
import type { CallCategory, CallLog, CallOutcome, CallScript } from '../db/types';

const CALL_CATEGORY_LABELS: Record<CallCategory, string> = {
  ROTINA_10_10: 'Oficina Ativa (10/10)',
  RAC_COMP_NEGATIVO: 'Recuperação RAC',
  PROSPECCAO: 'Prospecção Nova',
  POS_VENDA: 'Pós-Venda',
};

const OUTCOME_LABELS: Record<CallOutcome, string> = {
  ORCAMENTO_ABERTO: 'Orçamento Aberto',
  PEDIDO_FECHADO: 'Pedido Fechado',
  RECUPERADO_RAC: 'Recuperado RAC',
  SEM_DEMANDA_HOJE: 'Sem Demanda Hoje',
  RETORNAR: 'Retornar Depois',
  NAO_ATENDEU: 'Não Atendeu',
};

let activeCategory: CallCategory = 'ROTINA_10_10';
let activeScriptId: string | null = null;
let activeStepIdx = 0;
let callInProgress = false;
let callStartedAt = 0;

function openScriptEditor(existing: CallScript | null, onSaved: () => void): void {
  const s = existing ?? {
    id: '',
    category: activeCategory,
    title: '',
    isFavorite: false,
    steps: [
      { phase: 'Abertura', durationSec: 10, text: 'Fala {{contato}}, aqui é {{coordenador}} da {{loja}}.' },
      { phase: 'Gancho', durationSec: 20, text: '' },
      { phase: 'Sondagem de Elevador', durationSec: 20, text: '' },
      { phase: 'Fechamento', durationSec: 15, text: '' },
    ],
    tips: [],
  };

  openModal({
    title: existing ? 'Editar Roteiro de Ligação' : 'Novo Roteiro de Ligação',
    subtitle: 'Variáveis: {{contato}}, {{oficina}}, {{coordenador}}, {{loja}}, {{peca}}',
    wide: true,
    bodyHtml: `
      <form data-script-form class="space-y-3">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Categoria</label>
            <select name="category" class="az-input">
              ${(Object.keys(CALL_CATEGORY_LABELS) as CallCategory[])
                .map((cat) => `<option value="${cat}" ${s.category === cat ? 'selected' : ''}>${CALL_CATEGORY_LABELS[cat]}</option>`)
                .join('')}
            </select>
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Título</label>
            <input type="text" name="title" value="${escapeHtml(s.title)}" required placeholder="Ex: Retorno Pós-Campanha" class="az-input" />
          </div>
        </div>

        <div class="space-y-2">
          ${s.steps
            .map(
              (st, idx) => `
              <div class="az-card-subtle p-3 space-y-2">
                <div class="grid grid-cols-3 gap-2">
                  <input type="text" name="stepPhase${idx}" value="${escapeHtml(st.phase)}" placeholder="Fase" class="az-input col-span-2 !min-h-[38px] text-xs font-semibold" />
                  <input type="number" name="stepDur${idx}" value="${st.durationSec}" min="5" max="180" class="az-input !min-h-[38px] text-xs" />
                </div>
                <textarea name="stepText${idx}" rows="2" class="az-input text-xs" placeholder="Texto do passo com variáveis...">${escapeHtml(st.text)}</textarea>
              </div>
            `,
            )
            .join('')}
        </div>

        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Dicas (uma por linha)</label>
          <textarea name="tips" rows="2" class="az-input text-xs" placeholder="Ex: Ligue entre 08h15 e 09h30.">${escapeHtml(s.tips.join('\n'))}</textarea>
        </div>

        <div class="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button type="button" data-sc-cancel class="az-btn-secondary">Cancelar</button>
          <button type="submit" class="az-btn-primary">Salvar Roteiro</button>
        </div>
      </form>
    `,
    onMount: (panel, close) => {
      panel.querySelector('[data-sc-cancel]')?.addEventListener('click', close);
      panel.querySelector<HTMLFormElement>('[data-script-form]')?.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.currentTarget as HTMLFormElement);
        const category = String(fd.get('category')) as CallCategory;
        const title = String(fd.get('title') ?? '').trim();
        const steps = s.steps.map((_, idx) => ({
          phase: String(fd.get(`stepPhase${idx}`) ?? `Passo ${idx + 1}`).trim(),
          durationSec: Math.max(5, Number(fd.get(`stepDur${idx}`) ?? 15)),
          text: String(fd.get(`stepText${idx}`) ?? '').trim(),
        }));
        const tips = String(fd.get('tips') ?? '')
          .split('\n')
          .map((t) => t.trim())
          .filter(Boolean);

        const record: CallScript = {
          id: existing?.id || createId('call-script'),
          category,
          title,
          isFavorite: existing?.isFavorite ?? false,
          steps,
          tips,
        };
        await saveCallScript(record);
        invalidateSearchIndex();
        activeCategory = category;
        activeScriptId = record.id;
        close();
        showToast('Roteiro salvo no IndexedDB!', 'success');
        onSaved();
      });
    },
  });
}

export async function renderCallsView(container: HTMLElement): Promise<void> {
  const [allScripts, todayLogs, config] = await Promise.all([
    getAllCallScripts(),
    getCallLogsByDate(getTodayISO()),
    getOrCreateComboConfig(),
  ]);
  appState.comboConfig = config;

  const filtered = allScripts.filter((s) => s.category === activeCategory);
  let activeScript = filtered.find((s) => s.id === activeScriptId) ?? filtered[0] ?? null;
  if (activeScript) {
    activeScriptId = activeScript.id;
  } else {
    activeScriptId = null;
  }
  if (activeScript && activeStepIdx >= activeScript.steps.length) {
    activeStepIdx = 0;
  }

  const client = appState.selectedClient;
  const officeName = client?.name ?? '';
  const contactName = client?.contactName ?? '';
  const phone = client?.phone ?? '';

  const callsDone = todayLogs.length;
  const pct = Math.min(100, Math.round((callsDone / 10) * 100));

  const getVars = () => ({
    oficina: officeName || undefined,
    contato: contactName || undefined,
    nome: contactName || undefined,
    coordenador: config.defaultCoordinatorName,
    loja: config.defaultStoreName,
  });

  container.innerHTML = `
    <div class="space-y-4">
      <!-- Progress 10/10 + Best Time Banner -->
      <section class="az-card p-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Roteiro Guiado — Rotina 10/10 &amp; RAC</h1>
            <p class="mt-0.5 flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400">
              ${icon('Clock', 'h-3.5 w-3.5')} Melhores janelas: <strong>08h15–09h30</strong> e <strong>13h30–15h00</strong>
            </p>
          </div>
          <div class="flex items-center gap-2">
            <div class="rounded-xl border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-right">
              <p class="text-[10px] font-bold uppercase text-orange-600 dark:text-orange-300">Meta Diária</p>
              <p class="text-lg font-black leading-tight text-slate-900 dark:text-white">${callsDone}<span class="text-xs font-semibold text-slate-500">/10</span></p>
            </div>
            <button type="button" data-new-script class="az-btn-primary !min-h-[44px] !px-3 text-xs">
              ${icon('Plus', 'h-4 w-4')} Novo
            </button>
          </div>
        </div>
        <div class="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#262D3A]">
          <div class="h-full rounded-full ${callsDone >= 10 ? 'bg-emerald-500' : 'bg-orange-500'} transition-all" style="width:${pct}%"></div>
        </div>
      </section>

      <!-- Office Selector (AZ-COMMAND Sync) -->
      <section class="az-card p-4">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <div class="sm:col-span-2">
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Oficina da Carteira (AZ-COMMAND)
            </label>
            <select data-client-select class="az-input">
              <option value="">— Digitar manualmente —</option>
              ${config.importedPriorityClients
                .map((cli) => {
                  const tag = cli.status === 'RAC_INATIVO' ? '[RAC]' : cli.status === 'EM_QUEDA' ? '[QUEDA]' : `[${cli.status}]`;
                  return `<option value="${escapeHtml(cli.id)}" ${client?.id === cli.id ? 'selected' : ''}>${tag} ${escapeHtml(cli.name)} (${escapeHtml(cli.contactName)})</option>`;
                })
                .join('')}
            </select>
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Contato ({{contato}})</label>
            <input type="text" data-ctx-contact value="${escapeHtml(contactName)}" placeholder="Ex: Marcos" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">WhatsApp</label>
            <input type="tel" data-ctx-phone value="${escapeHtml(phone)}" placeholder="11999999999" class="az-input" />
          </div>
        </div>
        <div class="mt-2.5">
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Nome da Oficina ({{oficina}})</label>
          <input type="text" data-ctx-office value="${escapeHtml(officeName)}" placeholder="Ex: Auto Center São Jorge" class="az-input" />
        </div>
      </section>

      <!-- Scenario Tabs -->
      <div class="az-scroll-x flex items-center gap-2 pb-1">
        ${(Object.keys(CALL_CATEGORY_LABELS) as CallCategory[])
          .map(
            (cat) => `
            <button
              type="button"
              data-call-cat="${cat}"
              class="min-h-[42px] shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                activeCategory === cat
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'border border-slate-300 bg-white text-slate-700 hover:border-orange-500 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-200'
              }"
            >${CALL_CATEGORY_LABELS[cat]}</button>
          `,
          )
          .join('')}
      </div>

      <!-- Script selector pills when category has > 1 -->
      ${
        filtered.length > 1
          ? `
            <div class="flex flex-wrap gap-2">
              ${filtered
                .map(
                  (sc) => `
                  <button
                    type="button"
                    data-select-script="${escapeHtml(sc.id)}"
                    class="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      activeScript?.id === sc.id
                        ? 'border-orange-500 bg-orange-500/15 text-orange-600 dark:text-orange-300'
                        : 'border-slate-300 bg-white text-slate-600 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-300'
                    }"
                  >
                    ${sc.isFavorite ? icon('Star', 'h-3.5 w-3.5 text-amber-500') : ''}
                    ${escapeHtml(sc.title)}
                  </button>
                `,
                )
                .join('')}
            </div>
          `
          : ''
      }

      <!-- Active "Em Ligação" Guided Mode -->
      ${
        activeScript
          ? `
            <section class="az-card p-4">
              <div class="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 class="text-base font-bold text-slate-900 dark:text-white">${escapeHtml(activeScript.title)}</h2>
                  <p class="text-xs text-slate-500 dark:text-slate-400">
                    ${activeScript.steps.length} passos • Total sugerido: ${activeScript.steps.reduce((acc, s) => acc + s.durationSec, 0)}s
                  </p>
                </div>
                <div class="flex items-center gap-1.5">
                  <button type="button" data-fav-script class="az-btn-secondary !min-h-[38px] !px-2.5" title="Favoritar">
                    ${icon('Star', `h-4 w-4 ${activeScript.isFavorite ? 'text-amber-500' : ''}`)}
                  </button>
                  <button type="button" data-edit-script class="az-btn-secondary !min-h-[38px] !px-2.5" title="Editar roteiro">
                    ${icon('Pencil', 'h-4 w-4')}
                  </button>
                  <button type="button" data-del-script class="az-btn-secondary !min-h-[38px] !px-2.5 text-red-500" title="Excluir roteiro">
                    ${icon('Trash2', 'h-4 w-4')}
                  </button>
                </div>
              </div>

              <!-- Call Mode Controls -->
              <div class="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 p-3">
                <div class="flex items-center gap-3">
                  <span data-step-clock class="rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-lg font-black tabular-nums text-white dark:bg-[#0B0E13]">
                    ${formatDuration(activeScript.steps[activeStepIdx]?.durationSec ?? 10)}
                  </span>
                  <div>
                    <p class="text-[10px] font-bold uppercase text-orange-600 dark:text-orange-300">
                      ${callInProgress ? 'EM LIGAÇÃO' : 'MODO GUIADO'} • Passo ${activeStepIdx + 1}/${activeScript.steps.length}
                    </p>
                    <p class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(activeScript.steps[activeStepIdx]?.phase ?? '')}</p>
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" data-call-start class="az-btn-primary !min-h-[42px] text-xs">
                    ${icon(callInProgress ? 'RefreshCw' : 'Play', 'h-4 w-4')} ${callInProgress ? 'Reiniciar Passo' : 'Iniciar Ligação'}
                  </button>
                  <button type="button" data-call-next class="az-btn-secondary !min-h-[42px] text-xs">
                    Próximo Passo ${icon('ChevronRight', 'h-4 w-4')}
                  </button>
                </div>
              </div>

              <!-- 4 Timed Steps -->
              <div class="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                ${activeScript.steps
                  .map((step, idx) => {
                    const isCurrent = idx === activeStepIdx;
                    return `
                      <div
                        data-step-card="${idx}"
                        class="cursor-pointer rounded-xl border p-3.5 transition ${
                          isCurrent
                            ? 'border-orange-500 bg-orange-500/5 ring-2 ring-orange-500/20'
                            : 'border-slate-200 bg-slate-50 opacity-85 hover:opacity-100 dark:border-[#2A3342] dark:bg-[#11151C]'
                        }"
                      >
                        <div class="mb-1.5 flex items-center justify-between gap-2">
                          <span class="text-xs font-black uppercase tracking-wide ${isCurrent ? 'text-orange-600 dark:text-orange-400' : 'text-slate-500 dark:text-slate-400'}">
                            ${idx + 1}. ${escapeHtml(step.phase)}
                          </span>
                          <span class="rounded-md bg-slate-200 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-[#262D3A] dark:text-slate-200">
                            ${step.durationSec}s
                          </span>
                        </div>
                        <p data-step-body="${idx}" class="text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                          ${interpolatePreviewHtml(step.text, getVars())}
                        </p>
                      </div>
                    `;
                  })
                  .join('')}
              </div>

              <div class="mt-3 flex flex-wrap gap-2">
                <button type="button" data-copy-script class="az-btn-secondary flex-1 !min-h-[42px] text-xs">
                  ${icon('Copy', 'h-4 w-4')} Copiar Roteiro Completo
                </button>
                <a data-wa-script href="${escapeHtml(buildWhatsAppUrl(phone, interpolateText(activeScript.steps.map((s) => s.text).join('\n\n'), getVars())))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp !min-h-[42px] text-xs">
                  ${icon('MessageCircle', 'h-4 w-4')} Enviar Resumo Zap
                </a>
              </div>

              ${
                activeScript.tips.length > 0
                  ? `
                    <div class="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#262D3A] dark:bg-[#11151C]">
                      <p class="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                        ${icon('Zap', 'h-3.5 w-3.5 text-amber-500')} Dicas Táticas
                      </p>
                      <ul class="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                        ${activeScript.tips.map((t) => `<li>• ${escapeHtml(t)}</li>`).join('')}
                      </ul>
                    </div>
                  `
                  : ''
              }
            </section>
          `
          : `<div class="az-card p-6 text-center text-sm text-slate-500">Nenhum roteiro nesta categoria. Clique em "Novo" para criar.</div>`
      }

      <!-- Save Call Outcome Form -->
      <section class="az-card p-4">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-sm font-bold text-slate-900 dark:text-white">Registrar Resultado da Ligação</h2>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Compatível com a tabela <code>calls</code> do AZ-COMMAND.</p>
          </div>
          ${
            todayLogs.length > 0
              ? `<button type="button" data-export-last-call class="az-btn-secondary !min-h-[38px] !px-3 text-xs">${icon('Download', 'h-3.5 w-3.5')} Exportar Última (JSON)</button>`
              : ''
          }
        </div>
        <form data-log-call-form class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Resultado</label>
            <select name="outcome" class="az-input">
              ${(Object.keys(OUTCOME_LABELS) as CallOutcome[])
                .map((o) => `<option value="${o}">${OUTCOME_LABELS[o]}</option>`)
                .join('')}
            </select>
          </div>
          <div class="sm:col-span-2">
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Observação Rápida</label>
            <input type="text" name="notes" placeholder="Ex: Cotou kit embreagem Gol G6 — aguardando cliente final." class="az-input" />
          </div>
          <div class="sm:col-span-3 flex flex-wrap justify-end gap-2">
            <button type="submit" class="az-btn-primary w-full sm:w-auto">
              ${icon('CheckCircle2', 'h-4 w-4')} Salvar Ligação (+1 no 10/10)
            </button>
          </div>
        </form>

        ${
          todayLogs.length > 0
            ? `
              <div class="mt-4 space-y-2 border-t border-slate-200 pt-3 dark:border-[#262D3A]">
                <p class="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Registradas Hoje (${todayLogs.length})</p>
                ${todayLogs
                  .slice(0, 6)
                  .map(
                    (log) => `
                    <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-[#11151C]">
                      <div class="min-w-0">
                        <span class="font-bold text-slate-900 dark:text-slate-100">${escapeHtml(log.clientName)}</span>
                        <span class="text-slate-500"> • ${escapeHtml(OUTCOME_LABELS[log.outcome])}</span>
                        ${log.notes ? `<p class="truncate text-slate-500 dark:text-slate-400">${escapeHtml(log.notes)}</p>` : ''}
                      </div>
                      <button type="button" data-export-call="${escapeHtml(log.id)}" class="rounded-lg border border-slate-300 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:border-orange-500 hover:text-orange-500 dark:border-[#303949] dark:text-slate-300">
                        JSON
                      </button>
                    </div>
                  `,
                  )
                  .join('')}
              </div>
            `
            : ''
        }
      </section>
    </div>
  `;

  const contactInput = container.querySelector<HTMLInputElement>('[data-ctx-contact]');
  const officeInput = container.querySelector<HTMLInputElement>('[data-ctx-office]');
  const phoneInput = container.querySelector<HTMLInputElement>('[data-ctx-phone]');
  const clientSelect = container.querySelector<HTMLSelectElement>('[data-client-select]');

  const updateDynamicText = (): void => {
    if (!activeScript) return;
    const vars = {
      oficina: officeInput?.value.trim() || undefined,
      contato: contactInput?.value.trim() || undefined,
      nome: contactInput?.value.trim() || undefined,
      coordenador: config.defaultCoordinatorName,
      loja: config.defaultStoreName,
    };
    activeScript.steps.forEach((step, idx) => {
      const el = container.querySelector<HTMLElement>(`[data-step-body="${idx}"]`);
      if (el) el.innerHTML = interpolatePreviewHtml(step.text, vars);
    });
    const waLink = container.querySelector<HTMLAnchorElement>('[data-wa-script]');
    if (waLink) {
      waLink.href = buildWhatsAppUrl(
        phoneInput?.value ?? '',
        interpolateText(activeScript.steps.map((s) => s.text).join('\n\n'), vars),
      );
    }
  };

  contactInput?.addEventListener('input', updateDynamicText);
  officeInput?.addEventListener('input', updateDynamicText);
  phoneInput?.addEventListener('input', updateDynamicText);

  clientSelect?.addEventListener('change', () => {
    const id = clientSelect.value;
    const found = config.importedPriorityClients.find((c) => c.id === id) ?? null;
    selectPriorityClient(found);
    if (officeInput) officeInput.value = found?.name ?? '';
    if (contactInput) contactInput.value = found?.contactName ?? '';
    if (phoneInput) phoneInput.value = found?.phone ?? '';
    updateDynamicText();
  });

  container.querySelectorAll<HTMLButtonElement>('[data-call-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.callCat as CallCategory;
      activeCategory = cat;
      activeScriptId = null;
      activeStepIdx = 0;
      stopCallStepTimer();
      callInProgress = false;
      void renderCallsView(container);
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-select-script]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeScriptId = btn.dataset.selectScript ?? null;
      activeStepIdx = 0;
      stopCallStepTimer();
      callInProgress = false;
      void renderCallsView(container);
    });
  });

  const stepClock = container.querySelector<HTMLElement>('[data-step-clock]');
  const startStep = (idx: number): void => {
    if (!activeScript) return;
    activeStepIdx = idx;
    const step = activeScript.steps[idx];
    if (!step) return;
    callInProgress = true;
    if (callStartedAt === 0) callStartedAt = Date.now();
    startCallStepTimer(step.durationSec, (rem) => {
      if (stepClock) {
        stepClock.textContent = formatDuration(rem);
        stepClock.classList.toggle('text-red-400', rem === 0);
      }
    });
    container.querySelectorAll<HTMLElement>('[data-step-card]').forEach((card) => {
      const cIdx = Number(card.dataset.stepCard);
      const isCurr = cIdx === idx;
      card.classList.toggle('border-orange-500', isCurr);
      card.classList.toggle('ring-2', isCurr);
      card.classList.toggle('ring-orange-500/20', isCurr);
    });
  };

  container.querySelector('[data-call-start]')?.addEventListener('click', () => {
    startStep(activeStepIdx);
    showToast(`Passo ${activeStepIdx + 1} cronometrado!`, 'info');
  });

  container.querySelector('[data-call-next]')?.addEventListener('click', () => {
    if (!activeScript) return;
    const next = (activeStepIdx + 1) % activeScript.steps.length;
    activeStepIdx = next;
    if (callInProgress) {
      startStep(next);
    } else {
      void renderCallsView(container);
    }
  });

  container.querySelectorAll<HTMLElement>('[data-step-card]').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.stepCard);
      activeStepIdx = idx;
      if (callInProgress) {
        startStep(idx);
      } else {
        void renderCallsView(container);
      }
    });
  });

  container.querySelector('[data-copy-script]')?.addEventListener('click', async () => {
    if (!activeScript) return;
    const vars = {
      oficina: officeInput?.value.trim() || undefined,
      contato: contactInput?.value.trim() || undefined,
      nome: contactInput?.value.trim() || undefined,
      coordenador: config.defaultCoordinatorName,
      loja: config.defaultStoreName,
    };
    const text = interpolateText(
      activeScript.steps.map((s) => `[${s.phase} - ${s.durationSec}s]\n${s.text}`).join('\n\n'),
      vars,
    );
    const ok = await copyToClipboard(text);
    showToast(ok ? 'Roteiro copiado!' : 'Falha ao copiar.', ok ? 'success' : 'error');
  });

  container.querySelector('[data-new-script]')?.addEventListener('click', () => {
    openScriptEditor(null, () => void renderCallsView(container));
  });

  container.querySelector('[data-edit-script]')?.addEventListener('click', () => {
    if (activeScript) openScriptEditor(activeScript, () => void renderCallsView(container));
  });

  container.querySelector('[data-fav-script]')?.addEventListener('click', async () => {
    if (!activeScript) return;
    await saveCallScript({ ...activeScript, isFavorite: !activeScript.isFavorite });
    showToast(activeScript.isFavorite ? 'Removido dos favoritos.' : 'Roteiro favoritado!', 'info');
    void renderCallsView(container);
  });

  container.querySelector('[data-del-script]')?.addEventListener('click', () => {
    if (!activeScript) return;
    confirmDialog({
      title: 'Excluir roteiro?',
      message: `Remover "${activeScript.title}" do seu playbook local?`,
      confirmLabel: 'Excluir',
      danger: true,
      onConfirm: async () => {
        if (!activeScript) return;
        await deleteCallScript(activeScript.id);
        invalidateSearchIndex();
        activeScriptId = null;
        showToast('Roteiro excluído.', 'info');
        void renderCallsView(container);
      },
    });
  });

  container.querySelector<HTMLFormElement>('[data-log-call-form]')?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget as HTMLFormElement);
    const outcome = String(fd.get('outcome') ?? 'ORCAMENTO_ABERTO') as CallOutcome;
    const notes = String(fd.get('notes') ?? '').trim();
    const durationSeconds = callStartedAt > 0 ? Math.max(5, Math.round((Date.now() - callStartedAt) / 1000)) : 65;

    const log: CallLog = {
      id: createId('call'),
      clientId: client?.id,
      clientName: officeInput?.value.trim() || 'Oficina Balcão',
      contactName: contactInput?.value.trim() || 'Responsável',
      phone: phoneInput?.value.trim() || '',
      category: activeCategory,
      outcome,
      notes,
      durationSeconds,
      createdAt: new Date().toISOString(),
      date: getTodayISO(),
    };
    await saveCallLog(log);
    stopCallStepTimer();
    callInProgress = false;
    callStartedAt = 0;
    activeStepIdx = 0;
    showToast(`Ligação salva! Progresso: ${todayLogs.length + 1}/10`, 'success');
    void renderCallsView(container);
  });

  container.querySelector('[data-export-last-call]')?.addEventListener('click', () => {
    const last = todayLogs[0];
    if (!last) return;
    triggerJsonDownload(`az-call-${last.date}-${last.id}.json`, createQuickCallExport(last));
    showToast('JSON compatível com AZ-COMMAND exportado!', 'success');
  });

  container.querySelectorAll<HTMLButtonElement>('[data-export-call]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.exportCall;
      const found = todayLogs.find((l) => l.id === id);
      if (!found) return;
      triggerJsonDownload(`az-call-${found.date}-${found.id}.json`, createQuickCallExport(found));
      showToast('Ligação exportada em JSON!', 'success');
    });
  });

  hydrateIcons(container);
}
