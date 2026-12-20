import { bindSlaRadarEvents, renderSlaRadarHtml } from '../components/slaRadar';
import { showToast } from '../components/toast';
import { escapeHtml, formatPhoneDisplay, getTodayISO } from '../core/formatters';
import { hydrateIcons, icon } from '../core/icons';
import { interpolateText } from '../core/interpolator';
import { searchAll, type SearchResultItem, type SearchResultType } from '../core/search';
import { appState, navigateTo, selectPriorityClient } from '../core/state';
import { refreshFollowUpsCache } from '../core/timers';
import { buildWhatsAppUrl, copyToClipboard } from '../core/whatsapp';
import { getCallLogsByDate, getOrCreateComboConfig } from '../db/repository';
import type { PriorityClient } from '../db/types';

const RESULT_TYPE_ROUTE: Record<SearchResultType, () => void> = {
  objection: () => navigateTo('objections'),
  'cross-sell': () => navigateTo('cross-sell'),
  whatsapp: () => {
    appState.whatsappInitialTab = 'SLA_3MIN';
    navigateTo('whatsapp');
  },
  call: () => navigateTo('calls'),
  logistics: () => {
    appState.routineInitialTab = 'logistics';
    navigateTo('routine');
  },
};

function renderSearchResults(results: SearchResultItem[], query: string): string {
  if (!query.trim()) return '';
  if (results.length === 0) {
    return `
      <div class="mt-3 rounded-xl border border-dashed border-slate-300 px-4 py-5 text-center text-sm text-slate-500 dark:border-[#303949] dark:text-slate-400">
        Nenhum resultado encontrado para "<strong class="text-slate-700 dark:text-slate-200">${escapeHtml(query)}</strong>". Tente termos como <em>caro</em>, <em>pastilha</em>, <em>atraso</em> ou <em>10/10</em>.
      </div>
    `;
  }

  return `
    <div class="mt-3 space-y-2">
      <p class="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        ${results.length} resultado(s) instantâneo(s)
      </p>
      <div class="grid grid-cols-1 gap-2 md:grid-cols-2">
        ${results
          .map(
            (r, idx) => `
            <article class="az-card-subtle flex flex-col justify-between gap-2 p-3">
              <div class="min-w-0">
                <span class="inline-flex items-center rounded-md bg-orange-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-orange-600 dark:text-orange-300">
                  ${escapeHtml(r.badge)}
                </span>
                <p class="mt-1.5 text-sm font-bold text-slate-900 dark:text-slate-100">${escapeHtml(r.title)}</p>
                <p class="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">${escapeHtml(r.subtitle)}</p>
              </div>
              <div class="flex flex-wrap items-center gap-1.5 pt-1">
                <button type="button" data-sr-copy="${idx}" class="az-btn-secondary flex-1 !min-h-[38px] !px-2.5 !py-1 text-xs">
                  ${icon('Copy', 'h-3.5 w-3.5')} Copiar
                </button>
                <a href="${escapeHtml(buildWhatsAppUrl(appState.selectedClient?.phone ?? '', interpolateText(r.copyText, { contato: appState.selectedClient?.contactName, oficina: appState.selectedClient?.name, loja: appState.comboConfig?.defaultStoreName, coordenador: appState.comboConfig?.defaultCoordinatorName })))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp !min-h-[38px] !px-2.5 !py-1 text-xs">
                  ${icon('MessageCircle', 'h-3.5 w-3.5')} Zap
                </a>
                <button type="button" data-sr-open="${idx}" class="az-btn-primary !min-h-[38px] !px-2.5 !py-1 text-xs">
                  ${icon('ArrowUpRight', 'h-3.5 w-3.5')} Abrir
                </button>
              </div>
            </article>
          `,
          )
          .join('')}
      </div>
    </div>
  `;
}

function statusBadge(status: PriorityClient['status']): string {
  if (status === 'RAC_INATIVO') {
    return '<span class="rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-red-600 dark:text-red-300">RAC Inativo</span>';
  }
  if (status === 'EM_QUEDA') {
    return '<span class="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">Em Queda</span>';
  }
  if (status === 'PROSPECT') {
    return '<span class="rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-sky-700 dark:text-sky-300">Prospect</span>';
  }
  return '<span class="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">Ativo</span>';
}

export async function renderHomeView(container: HTMLElement): Promise<void> {
  const [followUps, todayCalls, config] = await Promise.all([
    refreshFollowUpsCache(),
    getCallLogsByDate(getTodayISO()),
    getOrCreateComboConfig(),
  ]);
  appState.comboConfig = config;

  const priorityClients = config.importedPriorityClients.slice(0, 6);
  const callsDone = todayCalls.length;
  const callsPct = Math.min(100, Math.round((callsDone / 10) * 100));
  const initialQuery = appState.searchQuery;
  const initialResults = initialQuery.trim() ? await searchAll(initialQuery) : [];

  container.innerHTML = `
    <div class="space-y-4">
      <!-- Hero Instant Global Search -->
      <section class="az-card p-4">
        <div class="mb-2.5 flex items-center justify-between gap-2">
          <div>
            <h1 class="text-base font-black tracking-tight text-slate-900 sm:text-lg dark:text-white">
              Modo Combate — Acesso em 1 Toque
            </h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              Busque objeções, venda agregada, templates Zap, scripts 10/10 e logística em &lt; 100ms.
            </p>
          </div>
          <div class="hidden items-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-xs font-bold text-orange-600 sm:flex dark:text-orange-300">
            ${icon('PhoneCall', 'h-3.5 w-3.5')} ${callsDone}/10 hoje
          </div>
        </div>

        <div class="relative">
          <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            ${icon('Search', 'h-5 w-5')}
          </span>
          <input
            type="search"
            data-global-search
            value="${escapeHtml(initialQuery)}"
            placeholder='Buscar agora: "caro", "pastilha", "atraso", "10/10"...'
            class="az-input !min-h-[50px] !pl-11 !pr-11 text-sm font-medium sm:text-base"
            autocomplete="off"
          />
          <button
            type="button"
            data-search-clear
            class="${initialQuery ? '' : 'hidden'} absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-[#252E3F] dark:hover:text-white"
            aria-label="Limpar busca"
          >
            ${icon('X', 'h-4 w-4')}
          </button>
        </div>

        <div class="az-scroll-x mt-2.5 flex items-center gap-1.5 pb-0.5">
          ${['caro', 'pastilha', 'atraso', '10/10', 'peca errada', 'correia', 'desconto', 'rac']
            .map(
              (chip) => `
              <button
                type="button"
                data-search-chip="${chip}"
                class="min-h-[34px] shrink-0 rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-orange-500 hover:text-orange-500 dark:border-[#303949] dark:bg-[#11151C] dark:text-slate-300 dark:hover:border-orange-500 dark:hover:text-orange-400"
              >${chip}</button>
            `,
            )
            .join('')}
        </div>

        <div data-search-results>${renderSearchResults(initialResults, initialQuery)}</div>
      </section>

      <!-- Live SLA Radar -->
      <div data-home-sla-wrap>${renderSlaRadarHtml(followUps)}</div>

      <!-- Counter Quick Actions + Daily 10/10 Meter -->
      <section class="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <button type="button" data-quick-route="calls" class="az-card flex min-h-[82px] flex-col items-start justify-between p-3.5 text-left transition hover:border-orange-500 active:scale-[0.98]">
          <div class="flex w-full items-center justify-between">
            <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500">${icon('PhoneCall', 'h-4 w-4')}</span>
            <span class="text-xs font-black text-orange-500">${callsDone}/10</span>
          </div>
          <div>
            <p class="text-xs font-bold text-slate-900 dark:text-slate-100">Rotina 10/10</p>
            <div class="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-[#262D3A]">
              <div class="h-full rounded-full bg-orange-500" style="width:${callsPct}%"></div>
            </div>
          </div>
        </button>

        <button type="button" data-quick-wa="builder" class="az-card flex min-h-[82px] flex-col items-start justify-between p-3.5 text-left transition hover:border-emerald-500 active:scale-[0.98]">
          <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">${icon('Send', 'h-4 w-4')}</span>
          <div>
            <p class="text-xs font-bold text-slate-900 dark:text-slate-100">Orçamento Zap</p>
            <p class="text-[10px] text-slate-500 dark:text-slate-400">Meta SLA &lt; 3 min</p>
          </div>
        </button>

        <button type="button" data-quick-routine="logistics" class="az-card flex min-h-[82px] flex-col items-start justify-between p-3.5 text-left transition hover:border-red-500 active:scale-[0.98]">
          <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-red-500/15 text-red-500">${icon('Truck', 'h-4 w-4')}</span>
          <div>
            <p class="text-xs font-bold text-slate-900 dark:text-slate-100">Crise / Troca</p>
            <p class="text-[10px] text-slate-500 dark:text-slate-400">Motoboy &amp; protocolo</p>
          </div>
        </button>

        <button type="button" data-quick-routine="alignment" class="az-card flex min-h-[82px] flex-col items-start justify-between p-3.5 text-left transition hover:border-amber-500 active:scale-[0.98]">
          <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">${icon('ClipboardCheck', 'h-4 w-4')}</span>
          <div>
            <p class="text-xs font-bold text-slate-900 dark:text-slate-100">Alinhamento 5m</p>
            <p class="text-[10px] text-slate-500 dark:text-slate-400">Meio e fim do dia</p>
          </div>
        </button>
      </section>

      <!-- Priority Workshops / RAC from AZ-COMMAND -->
      <section class="az-card p-4">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">
              ${icon('Target', 'h-4 w-4')}
            </span>
            <div>
              <h2 class="text-sm font-bold text-slate-900 dark:text-slate-100">Oficinas Prioritárias / RAC (AZ-COMMAND)</h2>
              <p class="text-[11px] text-slate-500 dark:text-slate-400">
                ${config.importedPriorityClients.length} oficina(s) na lista local • Destaque para RAC Inativo e Em Queda.
              </p>
            </div>
          </div>
          <button type="button" data-quick-route="combo" class="az-btn-secondary !min-h-[38px] !px-3 !py-1.5 text-xs">
            ${icon('Upload', 'h-3.5 w-3.5')} Importar JSON
          </button>
        </div>

        ${
          priorityClients.length === 0
            ? `<p class="text-xs text-slate-500 dark:text-slate-400">Nenhuma oficina importada ainda. Use "Importar JSON" em Combo & Configurações.</p>`
            : `
              <div class="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
                ${priorityClients
                  .map(
                    (cli, idx) => `
                    <article class="az-card-subtle flex flex-col justify-between gap-2.5 p-3">
                      <div>
                        <div class="flex items-start justify-between gap-2">
                          <p class="truncate text-sm font-bold text-slate-900 dark:text-slate-100">${escapeHtml(cli.name)}</p>
                          ${statusBadge(cli.status)}
                        </div>
                        <p class="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                          ${escapeHtml(cli.contactName)}${cli.phone ? ` • ${escapeHtml(formatPhoneDisplay(cli.phone))}` : ''}${typeof cli.compDeltaPct === 'number' ? ` • <span class="font-semibold ${cli.compDeltaPct < 0 ? 'text-red-500' : 'text-emerald-500'}">${cli.compDeltaPct > 0 ? '+' : ''}${cli.compDeltaPct}%</span>` : ''}
                        </p>
                      </div>
                      <div class="flex items-center gap-2">
                        <button type="button" data-cli-call="${idx}" class="az-btn-primary flex-1 !min-h-[40px] !py-1.5 text-xs">
                          ${icon('PhoneCall', 'h-3.5 w-3.5')} Ligar
                        </button>
                        <a href="${escapeHtml(buildWhatsAppUrl(cli.phone, `Fala ${cli.contactName}, tudo certo na ${cli.name}? Aqui é ${config.defaultCoordinatorName} da ${config.defaultStoreName}.`))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp !min-h-[40px] !px-3 !py-1.5 text-xs">
                          ${icon('MessageCircle', 'h-3.5 w-3.5')} Zap
                        </a>
                      </div>
                    </article>
                  `,
                  )
                  .join('')}
              </div>
            `
        }
      </section>
    </div>
  `;

  let currentResults: SearchResultItem[] = initialResults;
  const searchInput = container.querySelector<HTMLInputElement>('[data-global-search]');
  const clearBtn = container.querySelector<HTMLButtonElement>('[data-search-clear]');
  const resultsWrap = container.querySelector<HTMLElement>('[data-search-results]');

  const bindResultActions = (): void => {
    if (!resultsWrap) return;
    resultsWrap.querySelectorAll<HTMLButtonElement>('[data-sr-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.dataset.srCopy);
        const item = currentResults[idx];
        if (!item) return;
        const text = interpolateText(item.copyText, {
          contato: appState.selectedClient?.contactName,
          oficina: appState.selectedClient?.name,
          loja: config.defaultStoreName,
          coordenador: config.defaultCoordinatorName,
        });
        const ok = await copyToClipboard(text);
        showToast(ok ? 'Texto copiado para a área de transferência!' : 'Não foi possível copiar.', ok ? 'success' : 'error');
      });
    });

    resultsWrap.querySelectorAll<HTMLButtonElement>('[data-sr-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.srOpen);
        const item = currentResults[idx];
        if (!item) return;
        RESULT_TYPE_ROUTE[item.type]();
      });
    });

    hydrateIcons(resultsWrap);
  };

  const runSearch = async (query: string): Promise<void> => {
    appState.searchQuery = query;
    clearBtn?.classList.toggle('hidden', !query);
    if (!resultsWrap) return;
    if (!query.trim()) {
      currentResults = [];
      resultsWrap.innerHTML = '';
      return;
    }
    currentResults = await searchAll(query);
    resultsWrap.innerHTML = renderSearchResults(currentResults, query);
    bindResultActions();
  };

  searchInput?.addEventListener('input', () => {
    void runSearch(searchInput.value);
  });

  clearBtn?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    void runSearch('');
  });

  container.querySelectorAll<HTMLButtonElement>('[data-search-chip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.searchChip ?? '';
      if (searchInput) searchInput.value = q;
      void runSearch(q);
    });
  });

  bindResultActions();

  const slaWrap = container.querySelector<HTMLElement>('[data-home-sla-wrap]');
  const refreshSlaOnly = async (): Promise<void> => {
    if (!slaWrap) return;
    const latest = await refreshFollowUpsCache();
    slaWrap.innerHTML = renderSlaRadarHtml(latest);
    bindSlaRadarEvents(slaWrap, () => {
      void refreshSlaOnly();
    });
  };
  if (slaWrap) {
    bindSlaRadarEvents(slaWrap, () => {
      void refreshSlaOnly();
    });
  }

  container.querySelectorAll<HTMLButtonElement>('[data-quick-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const route = btn.dataset.quickRoute;
      if (route === 'calls' || route === 'combo') navigateTo(route);
    });
  });

  container.querySelector('[data-quick-wa="builder"]')?.addEventListener('click', () => {
    appState.whatsappInitialTab = 'builder';
    navigateTo('whatsapp');
  });

  container.querySelectorAll<HTMLButtonElement>('[data-quick-routine]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.quickRoutine === 'logistics' ? 'logistics' : 'alignment';
      appState.routineInitialTab = tab;
      navigateTo('routine');
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-cli-call]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.cliCall);
      const client = priorityClients[idx];
      if (!client) return;
      selectPriorityClient(client);
      navigateTo('calls');
    });
  });

  hydrateIcons(container);
}
