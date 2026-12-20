import { showToast } from '../components/toast';
import { createSingleHuddleExport, triggerJsonDownload } from '../core/comboSync';
import {
  escapeHtml,
  formatCurrencyBRL,
  formatDateBR,
  formatDuration,
  getTodayISO,
} from '../core/formatters';
import { hydrateIcons, icon } from '../core/icons';
import { interpolatePreviewHtml, interpolateText } from '../core/interpolator';
import { appState } from '../core/state';
import {
  getAlignmentRemainingSeconds,
  isAlignmentTimerRunning,
  pauseAlignmentTimer,
  resetAlignmentTimer,
  startAlignmentTimer,
} from '../core/timers';
import { buildWhatsAppUrl, copyToClipboard } from '../core/whatsapp';
import {
  getAllAlignmentSessions,
  getAllLogisticsProtocols,
  getCallLogsByDate,
  getOrCreateComboConfig,
  upsertAlignmentSession,
} from '../db/repository';
import type { AlignmentMetrics, AlignmentSession, AlignmentShift, LogisticsProtocol } from '../db/types';

const MIDDAY_CHECKLIST: Array<{ id: string; label: string }> = [
  { id: 'mid-meta', label: 'Conferência prévia da meta do dia vs realizado da manhã.' },
  { id: 'mid-1010', label: 'Revisar quantas ligações 10/10 já foram feitas (meta mínima: 5 pela manhã).' },
  { id: 'mid-sla', label: 'Checar SLA de WhatsApp (< 3 min) e orçamentos parados sem follow-up de 20 min.' },
  { id: 'mid-perguntas', label: 'Perguntar a cada vendedor: "Qual maior cotação aberta agora? Onde travou?"' },
  { id: 'mid-motoboy', label: 'Checar com motoboys: rotas atrasadas, retornos ou trocas pendentes.' },
  { id: 'mid-prioridade', label: 'Definir a PRIORIDADE ÚNICA da tarde (1 foco claro para bater a meta).' },
];

const ENDDAY_CHECKLIST: Array<{ id: string; label: string }> = [
  { id: 'end-placar', label: 'Fechar placar final do dia (meta x realizado, conversão e venda agregada).' },
  { id: 'end-erros', label: 'Revisar perdas, devoluções e erros de peça (anotar causa raiz sem culpar pessoas).' },
  { id: 'end-caixa', label: 'Conferir caixa comercial, comprovantes PIX/cartão e recebimentos de motoboys.' },
  { id: 'end-logistica', label: 'Dar baixa final em todas as entregas, trocas expressas e garantias em aberto.' },
  { id: 'end-reconhecimento', label: 'Fazer 1 reconhecimento positivo real da equipe (atitude, venda agregada ou agilidade).' },
  { id: 'end-top3', label: 'Definir as 3 primeiras oficinas prioritárias para ligar às 08h15 de amanhã.' },
];

let activeSubTab: 'alignment' | 'logistics' | null = null;
let activeShift: AlignmentShift = 'MEIO_DIA';
const checklistDraft: Record<AlignmentShift, Record<string, boolean>> = {
  MEIO_DIA: {},
  FIM_DIA: {},
};
const logisticsChecks = new Map<string, Record<number, boolean>>();

function generateManagerReport(
  shift: AlignmentShift,
  dateISO: string,
  metrics: AlignmentMetrics,
  storeName: string,
  durationSeconds: number,
): string {
  const shiftLabel = shift === 'MEIO_DIA' ? 'MEIO DO DIA (Virada de Turno)' : 'FIM DO DIA (Fechamento)';
  const gap = metrics.metaDia - metrics.realizado;
  const pct = metrics.metaDia > 0 ? Math.round((metrics.realizado / metrics.metaDia) * 100) : 0;
  const priorities = metrics.nextDayPriorities.filter((p) => p.trim());

  const lines = [
    `*ALINHAMENTO ${shiftLabel} — ${storeName}*`,
    `Data: ${formatDateBR(dateISO)} | Duração: ${formatDuration(durationSeconds)}`,
    '',
    `*Placar Comercial:*`,
    `• Meta Dia: ${formatCurrencyBRL(metrics.metaDia)}`,
    `• Realizado: ${formatCurrencyBRL(metrics.realizado)} (${pct}%)${gap > 0 ? ` • Falta: ${formatCurrencyBRL(gap)}` : ' • META BATIDA!'}`,
    `• Ligações 10/10: ${metrics.callsDone}/10`,
    `• Orçamentos: ${metrics.quotesClosed} fechado(s) / ${metrics.quotesOpen} aberto(s)`,
    `• Venda Agregada: ${metrics.crossSellPct}% | SLA Entrega: ${metrics.deliverySlaPct}%`,
    `• Erros/Trocas: ${metrics.errorsCount} | Caixa Conferido: ${metrics.cashChecked ? 'SIM ✅' : 'PENDENTE ⚠️'}`,
  ];

  if (priorities.length > 0) {
    lines.push('');
    lines.push(shift === 'MEIO_DIA' ? '*Prioridade da Tarde:*' : '*Top 3 Oficinas às 08h15 de Amanhã:*');
    priorities.forEach((p, idx) => lines.push(`${idx + 1}. ${p}`));
  }

  return lines.join('\n');
}

export async function renderAlignmentLogisticsView(container: HTMLElement): Promise<void> {
  if (!activeSubTab) activeSubTab = appState.routineInitialTab;

  const today = getTodayISO();
  const [sessions, todayCalls, protocols, config] = await Promise.all([
    getAllAlignmentSessions(),
    getCallLogsByDate(today),
    getAllLogisticsProtocols(),
    getOrCreateComboConfig(),
  ]);
  appState.comboConfig = config;

  const remainingSec = getAlignmentRemainingSeconds();
  const timerRunning = isAlignmentTimerRunning();

  const existingSession = sessions.find((s) => s.date === today && s.shift === activeShift) ?? null;
  const currentChecklist = existingSession
    ? { ...existingSession.checklistState, ...checklistDraft[activeShift] }
    : checklistDraft[activeShift];

  const syncedToday = config.todayTargets?.syncedDate === today ? config.todayTargets : undefined;
  const m: AlignmentMetrics = existingSession?.metricsSnapshot ?? {
    metaDia: syncedToday?.dailyRevenueGoal || 12000,
    realizado: syncedToday?.dailyRevenueSoFar || 0,
    callsDone: Math.max(todayCalls.length, syncedToday?.callsDoneToday ?? 0),
    quotesOpen: 0,
    quotesClosed: 0,
    crossSellPct: 0,
    deliverySlaPct: 95,
    errorsCount: 0,
    cashChecked: false,
    nextDayPriorities: ['', '', ''],
  };

  const checklistItems = activeShift === 'MEIO_DIA' ? MIDDAY_CHECKLIST : ENDDAY_CHECKLIST;
  const elapsedSec = Math.max(0, 300 - remainingSec);
  const initialReport = generateManagerReport(activeShift, today, m, config.defaultStoreName, elapsedSec);

  container.innerHTML = `
    <div class="space-y-4">
      <!-- Sub Tabs -->
      <div class="grid grid-cols-2 gap-2 rounded-2xl border border-slate-300 bg-white p-1.5 dark:border-[#262D3A] dark:bg-[#161B22]">
        <button
          type="button"
          data-routine-tab="alignment"
          class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition ${
            activeSubTab === 'alignment'
              ? 'bg-orange-500 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#1C2330]'
          }"
        >
          ${icon('ClipboardCheck', 'h-4 w-4')} Alinhamento 5 min
        </button>
        <button
          type="button"
          data-routine-tab="logistics"
          class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition ${
            activeSubTab === 'logistics'
              ? 'bg-orange-500 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#1C2330]'
          }"
        >
          ${icon('Truck', 'h-4 w-4')} Logística &amp; Motoboys
        </button>
      </div>

      ${activeSubTab === 'alignment' ? renderAlignmentHtml() : renderLogisticsHtml()}
    </div>
  `;

  function renderAlignmentHtml(): string {
    return `
      <!-- Persistent 5-Minute Timer -->
      <section class="az-card p-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-wider text-orange-500">Cronômetro Objetivo</p>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Alinhamento Diário de 5 Minutos</h1>
          </div>
          <div class="flex items-center gap-2">
            <span data-alignment-clock class="rounded-xl bg-slate-900 px-4 py-2 font-mono text-2xl font-black tabular-nums ${
              remainingSec === 0 ? 'text-red-500' : remainingSec <= 60 ? 'text-amber-500' : timerRunning ? 'text-emerald-400' : 'text-white'
            } dark:bg-[#0B0E13]">
              ${formatDuration(remainingSec)}
            </span>
            <button type="button" data-timer-toggle class="az-btn-primary !min-h-[44px] !px-3.5 text-xs">
              ${icon(timerRunning ? 'Pause' : 'Play', 'h-4 w-4')} ${timerRunning ? 'Pausar' : 'Iniciar'}
            </button>
            <button type="button" data-timer-reset class="az-btn-secondary !min-h-[44px] !px-3" title="Reiniciar 5 min">
              ${icon('RotateCcw', 'h-4 w-4')}
            </button>
          </div>
        </div>

        <div class="mt-4 grid grid-cols-2 gap-2">
          <button type="button" data-shift="MEIO_DIA" class="min-h-[44px] rounded-xl border px-3 py-2 text-xs font-bold transition ${
            activeShift === 'MEIO_DIA'
              ? 'border-orange-500 bg-orange-500/15 text-orange-600 dark:text-orange-300'
              : 'border-slate-300 bg-slate-50 text-slate-600 dark:border-[#303949] dark:bg-[#11151C] dark:text-slate-300'
          }">
            Meio do Dia (Virada)
          </button>
          <button type="button" data-shift="FIM_DIA" class="min-h-[44px] rounded-xl border px-3 py-2 text-xs font-bold transition ${
            activeShift === 'FIM_DIA'
              ? 'border-orange-500 bg-orange-500/15 text-orange-600 dark:text-orange-300'
              : 'border-slate-300 bg-slate-50 text-slate-600 dark:border-[#303949] dark:bg-[#11151C] dark:text-slate-300'
          }">
            Fim do Dia (Fechamento)
          </button>
        </div>
      </section>

      <!-- Checklist -->
      <section class="az-card p-4">
        <h2 class="mb-3 text-sm font-bold text-slate-900 dark:text-white">
          Checklist — ${activeShift === 'MEIO_DIA' ? 'Meio do Dia (Virada de Turno)' : 'Fim do Dia (Fechamento)'}
        </h2>
        <div class="space-y-2">
          ${checklistItems
            .map(
              (item) => `
              <label class="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm transition hover:border-orange-500 has-[:checked]:border-emerald-500/50 has-[:checked]:bg-emerald-500/10 dark:border-[#2A3342] dark:bg-[#11151C]">
                <input type="checkbox" data-check-id="${item.id}" ${currentChecklist[item.id] ? 'checked' : ''} class="h-5 w-5 shrink-0 accent-emerald-500" />
                <span class="text-slate-800 dark:text-slate-100">${escapeHtml(item.label)}</span>
              </label>
            `,
            )
            .join('')}
        </div>
      </section>

      <!-- Metrics Snapshot & Report Generator -->
      <section class="az-card p-4">
        <h2 class="mb-3 text-sm font-bold text-slate-900 dark:text-white">Placar do Dia &amp; Gerador de Reporte</h2>
        <form data-metrics-form class="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Meta Dia (R$)</label>
            <input type="number" step="50" name="metaDia" value="${m.metaDia}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Realizado (R$)</label>
            <input type="number" step="50" name="realizado" value="${m.realizado}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Ligações 10/10</label>
            <input type="number" min="0" name="callsDone" value="${m.callsDone}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Erros / Trocas</label>
            <input type="number" min="0" name="errorsCount" value="${m.errorsCount}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Orç. Abertos</label>
            <input type="number" min="0" name="quotesOpen" value="${m.quotesOpen}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Orç. Fechados</label>
            <input type="number" min="0" name="quotesClosed" value="${m.quotesClosed}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Venda Agreg. (%)</label>
            <input type="number" min="0" max="100" name="crossSellPct" value="${m.crossSellPct}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">SLA Entrega (%)</label>
            <input type="number" min="0" max="100" name="deliverySlaPct" value="${m.deliverySlaPct}" class="az-input" />
          </div>

          <div class="col-span-2 sm:col-span-4">
            <label class="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-[#2A3342] dark:bg-[#11151C] dark:text-slate-200">
              <input type="checkbox" name="cashChecked" ${m.cashChecked ? 'checked' : ''} class="h-4 w-4 accent-emerald-500" />
              Caixa comercial conferido (PIX, cartão, dinheiro e baixa de motoboy)
            </label>
          </div>

          <div class="col-span-2 sm:col-span-4">
            <label class="mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              ${activeShift === 'MEIO_DIA' ? 'Prioridade única da tarde (e apoios)' : 'Top 3 Oficinas das 08h15 de amanhã'}
            </label>
            <div class="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <input type="text" name="prio0" value="${escapeHtml(m.nextDayPriorities[0] ?? '')}" placeholder="1. Ex: Auto Center São Jorge" class="az-input text-xs" />
              <input type="text" name="prio1" value="${escapeHtml(m.nextDayPriorities[1] ?? '')}" placeholder="2. Ex: Oficina Progresso" class="az-input text-xs" />
              <input type="text" name="prio2" value="${escapeHtml(m.nextDayPriorities[2] ?? '')}" placeholder="3. Ex: Box Turbo" class="az-input text-xs" />
            </div>
          </div>
        </form>

        <div class="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5">
          <p class="mb-2 text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Reporte Automático para o Gerente (WhatsApp)</p>
          <pre data-report-preview class="whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-slate-800 dark:text-slate-100">${escapeHtml(initialReport)}</pre>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" data-save-alignment class="az-btn-primary flex-1 text-xs">
              ${icon('CheckCircle2', 'h-4 w-4')} Salvar Sessão
            </button>
            <button type="button" data-copy-report class="az-btn-secondary flex-1 text-xs">
              ${icon('Copy', 'h-4 w-4')} Copiar Reporte
            </button>
            <button type="button" data-export-huddle class="az-btn-secondary text-xs">
              ${icon('Download', 'h-4 w-4')} JSON
            </button>
          </div>
        </div>
      </section>

      ${
        sessions.length > 0
          ? `
            <section class="az-card p-4">
              <h2 class="mb-2.5 text-sm font-bold text-slate-900 dark:text-white">Histórico de Alinhamentos (${sessions.length})</h2>
              <div class="space-y-2">
                ${sessions
                  .slice(0, 6)
                  .map(
                    (s) => `
                    <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-[#11151C]">
                      <div>
                        <span class="font-bold text-slate-900 dark:text-white">${formatDateBR(s.date)}</span>
                        <span class="text-slate-500"> • ${s.shift === 'MEIO_DIA' ? 'Meio do Dia' : 'Fim do Dia'}</span>
                        <span class="text-emerald-600 dark:text-emerald-400"> • ${formatCurrencyBRL(s.metricsSnapshot.realizado)}</span>
                      </div>
                      <button type="button" data-copy-hist="${escapeHtml(s.id)}" class="rounded-lg border border-slate-300 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-orange-500 hover:text-orange-500 dark:border-[#303949] dark:text-slate-300">
                        Copiar
                      </button>
                    </div>
                  `,
                  )
                  .join('')}
              </div>
            </section>
          `
          : ''
      }
    `;
  }

  function renderLogisticsHtml(): string {
    const client = appState.selectedClient;
    const vars = {
      contato: client?.contactName || undefined,
      nome: client?.contactName || undefined,
      oficina: client?.name || undefined,
      loja: config.defaultStoreName,
      prazo: '35 min',
    };

    return `
      <section class="grid grid-cols-1 gap-3 lg:grid-cols-2">
        ${protocols
          .map((proto: LogisticsProtocol) => {
            const isCrisis = proto.type === 'CRISE_PECA_ERRADA' || proto.type === 'ATRASO_MOTOBOY';
            const checkedMap = logisticsChecks.get(proto.id) ?? {};
            const resolvedMsg = interpolateText(proto.customerMessageTemplate, vars);
            return `
              <article class="az-card flex flex-col justify-between gap-3 p-4 ${isCrisis ? 'border-red-500/40' : ''}">
                <div class="space-y-2.5">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <span class="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                        isCrisis
                          ? 'bg-red-500/20 text-red-600 dark:text-red-300'
                          : 'bg-orange-500/15 text-orange-600 dark:text-orange-300'
                      }">${escapeHtml(proto.type)}</span>
                      <h2 class="mt-1 text-sm font-black text-slate-900 dark:text-white">${escapeHtml(proto.title)}</h2>
                    </div>
                    <button type="button" data-log-reset="${escapeHtml(proto.id)}" class="rounded-lg border border-slate-300 px-2.5 py-1 text-[11px] font-semibold text-slate-500 hover:text-orange-500 dark:border-[#303949] dark:text-slate-400">
                      Zerar
                    </button>
                  </div>

                  <div class="space-y-1.5">
                    ${proto.checklistSteps
                      .map(
                        (step, idx) => `
                        <label class="flex min-h-[42px] cursor-pointer items-start gap-2.5 rounded-xl bg-slate-50 px-3 py-2 text-xs has-[:checked]:bg-emerald-500/10 dark:bg-[#11151C]">
                          <input type="checkbox" data-log-check="${escapeHtml(proto.id)}:${idx}" ${checkedMap[idx] ? 'checked' : ''} class="mt-0.5 h-4 w-4 shrink-0 accent-emerald-500" />
                          <span class="text-slate-700 dark:text-slate-200">${escapeHtml(step)}</span>
                        </label>
                      `,
                      )
                      .join('')}
                  </div>

                  <div class="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">
                    <p class="mb-1 text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">Mensagem Pronta ao Cliente</p>
                    <p class="text-xs leading-relaxed text-slate-800 dark:text-slate-100">${interpolatePreviewHtml(proto.customerMessageTemplate, vars)}</p>
                  </div>
                </div>

                <div class="flex gap-2">
                  <button type="button" data-log-copy="${escapeHtml(proto.id)}" class="az-btn-secondary flex-1 text-xs">
                    ${icon('Copy', 'h-4 w-4')} Copiar Aviso
                  </button>
                  <a href="${escapeHtml(buildWhatsAppUrl(client?.phone ?? '', resolvedMsg))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp text-xs">
                    ${icon('MessageCircle', 'h-4 w-4')} Zap
                  </a>
                </div>
              </article>
            `;
          })
          .join('')}
      </section>
    `;
  }

  // Bind sub-tab switch
  container.querySelectorAll<HTMLButtonElement>('[data-routine-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSubTab = btn.dataset.routineTab === 'logistics' ? 'logistics' : 'alignment';
      appState.routineInitialTab = activeSubTab;
      void renderAlignmentLogisticsView(container);
    });
  });

  if (activeSubTab === 'alignment') {
    const form = container.querySelector<HTMLFormElement>('[data-metrics-form]');
    const reportEl = container.querySelector<HTMLElement>('[data-report-preview]');

    const readMetrics = (): AlignmentMetrics => {
      if (!form) return m;
      const fd = new FormData(form);
      return {
        metaDia: Number(fd.get('metaDia') ?? 0),
        realizado: Number(fd.get('realizado') ?? 0),
        callsDone: Number(fd.get('callsDone') ?? 0),
        quotesOpen: Number(fd.get('quotesOpen') ?? 0),
        quotesClosed: Number(fd.get('quotesClosed') ?? 0),
        crossSellPct: Number(fd.get('crossSellPct') ?? 0),
        deliverySlaPct: Number(fd.get('deliverySlaPct') ?? 0),
        errorsCount: Number(fd.get('errorsCount') ?? 0),
        cashChecked: fd.get('cashChecked') === 'on',
        nextDayPriorities: [
          String(fd.get('prio0') ?? '').trim(),
          String(fd.get('prio1') ?? '').trim(),
          String(fd.get('prio2') ?? '').trim(),
        ],
      };
    };

    const refreshPreview = (): void => {
      if (!reportEl) return;
      const sec = Math.max(0, 300 - getAlignmentRemainingSeconds());
      reportEl.textContent = generateManagerReport(activeShift, today, readMetrics(), config.defaultStoreName, sec);
    };

    form?.addEventListener('input', refreshPreview);
    form?.addEventListener('change', refreshPreview);

    container.querySelector('[data-timer-toggle]')?.addEventListener('click', () => {
      if (isAlignmentTimerRunning()) {
        pauseAlignmentTimer();
      } else {
        startAlignmentTimer();
      }
      void renderAlignmentLogisticsView(container);
    });

    container.querySelector('[data-timer-reset]')?.addEventListener('click', () => {
      resetAlignmentTimer();
      void renderAlignmentLogisticsView(container);
    });

    container.querySelectorAll<HTMLButtonElement>('[data-shift]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeShift = btn.dataset.shift === 'FIM_DIA' ? 'FIM_DIA' : 'MEIO_DIA';
        void renderAlignmentLogisticsView(container);
      });
    });

    container.querySelectorAll<HTMLInputElement>('[data-check-id]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.checkId;
        if (id) checklistDraft[activeShift][id] = cb.checked;
      });
    });

    const buildSessionRecord = (): AlignmentSession => {
      const metrics = readMetrics();
      const durationSeconds = Math.max(0, 300 - getAlignmentRemainingSeconds());
      const generatedReport = generateManagerReport(
        activeShift,
        today,
        metrics,
        config.defaultStoreName,
        durationSeconds,
      );
      return {
        id: `${today}-${activeShift}`,
        date: today,
        shift: activeShift,
        checklistState: { ...currentChecklist },
        metricsSnapshot: metrics,
        generatedReport,
        durationSeconds,
      };
    };

    container.querySelector('[data-save-alignment]')?.addEventListener('click', async () => {
      const session = buildSessionRecord();
      await upsertAlignmentSession(session);
      showToast('Alinhamento salvo no IndexedDB!', 'success');
      void renderAlignmentLogisticsView(container);
    });

    container.querySelector('[data-copy-report]')?.addEventListener('click', async () => {
      const session = buildSessionRecord();
      const ok = await copyToClipboard(session.generatedReport);
      showToast(ok ? 'Reporte copiado para WhatsApp!' : 'Falha ao copiar.', ok ? 'success' : 'error');
    });

    container.querySelector('[data-export-huddle]')?.addEventListener('click', () => {
      const session = buildSessionRecord();
      triggerJsonDownload(`az-huddle-${session.id}.json`, createSingleHuddleExport(session));
      showToast('Snapshot dailyHuddles (az-ecosystem-v1) exportado!', 'success');
    });

    container.querySelectorAll<HTMLButtonElement>('[data-copy-hist]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const found = sessions.find((s) => s.id === btn.dataset.copyHist);
        if (!found) return;
        const ok = await copyToClipboard(found.generatedReport);
        showToast(ok ? 'Reporte histórico copiado!' : 'Falha ao copiar.', ok ? 'success' : 'error');
      });
    });
  } else {
    container.querySelectorAll<HTMLInputElement>('[data-log-check]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const raw = cb.dataset.logCheck ?? '';
        const [protoId, idxStr] = raw.split(':');
        if (!protoId) return;
        const idx = Number(idxStr);
        const map = logisticsChecks.get(protoId) ?? {};
        map[idx] = cb.checked;
        logisticsChecks.set(protoId, map);
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-log-reset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.logReset;
        if (id) logisticsChecks.delete(id);
        showToast('Checklist reiniciado para novo despacho.', 'info');
        void renderAlignmentLogisticsView(container);
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-log-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const found = protocols.find((p) => p.id === btn.dataset.logCopy);
        if (!found) return;
        const client = appState.selectedClient;
        const text = interpolateText(found.customerMessageTemplate, {
          contato: client?.contactName || undefined,
          nome: client?.contactName || undefined,
          oficina: client?.name || undefined,
          loja: config.defaultStoreName,
          prazo: '35 min',
        });
        const ok = await copyToClipboard(text);
        showToast(ok ? 'Aviso de logística copiado!' : 'Falha ao copiar.', ok ? 'success' : 'error');
      });
    });
  }

  hydrateIcons(container);
}
