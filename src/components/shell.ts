import { escapeHtml } from '../core/formatters';
import { hydrateIcons, icon, type IconName } from '../core/icons';
import { appState, navigateTo, toggleTheme } from '../core/state';
import type { AppRoute } from '../db/types';
import { showToast } from './toast';

interface NavItem {
  route: AppRoute;
  label: string;
  shortLabel: string;
  iconName: IconName;
  mobileVisible: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { route: 'home', label: 'Modo Combate', shortLabel: 'Combate', iconName: 'Zap', mobileVisible: true },
  { route: 'calls', label: 'Ligações 10/10 & RAC', shortLabel: '10/10', iconName: 'PhoneCall', mobileVisible: true },
  { route: 'whatsapp', label: 'Central WhatsApp', shortLabel: 'WhatsApp', iconName: 'MessageCircle', mobileVisible: true },
  { route: 'cross-sell', label: 'Venda Agregada', shortLabel: 'Agregada', iconName: 'Layers', mobileVisible: true },
  { route: 'objections', label: 'Objeções & Crises', shortLabel: 'Objeções', iconName: 'ShieldAlert', mobileVisible: true },
  { route: 'routine', label: 'Alinhamento & Logística', shortLabel: 'Rotina', iconName: 'ClipboardCheck', mobileVisible: true },
  { route: 'combo', label: 'Combo & Configurações', shortLabel: 'Combo', iconName: 'Settings', mobileVisible: false },
];

export function renderShell(root: HTMLElement): HTMLElement {
  const isOnline = navigator.onLine;
  const cmdUrl = appState.comboConfig?.azCommandUrl?.trim() ?? '';
  const draftCount = appState.quoteCrossSellDraft.length;

  root.innerHTML = `
    <div class="min-h-dvh bg-slate-100 text-slate-900 dark:bg-[#0E1116] dark:text-slate-100">
      <!-- Desktop Sidebar -->
      <aside class="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-300 bg-white lg:flex dark:border-[#262D3A] dark:bg-[#11151C]">
        <div class="flex h-16 items-center gap-3 border-b border-slate-200 px-5 dark:border-[#262D3A]">
          <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 font-black tracking-tight text-white shadow-sm">AZ</div>
          <div class="min-w-0">
            <p class="truncate text-sm font-black tracking-tight text-slate-900 dark:text-white">AZ-PLAYBOOK</p>
            <p class="truncate text-[10px] font-semibold uppercase tracking-wider text-orange-500">Copiloto Tático B2B</p>
          </div>
        </div>

        <nav class="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Navegação principal">
          ${NAV_ITEMS.map((item) => {
            const active = appState.route === item.route;
            return `
              <button
                type="button"
                data-nav-route="${item.route}"
                class="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                  active
                    ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/20'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#1C2330]'
                }"
              >
                <span class="flex items-center gap-3">
                  ${icon(item.iconName, 'h-4 w-4 shrink-0')}
                  <span class="truncate">${escapeHtml(item.label)}</span>
                </span>
                ${
                  item.route === 'whatsapp' && draftCount > 0
                    ? `<span class="inline-flex h-5 min-w-5 items-center justify-center rounded-full ${active ? 'bg-white text-orange-600' : 'bg-emerald-500 text-white'} px-1.5 text-[10px] font-bold">${draftCount}</span>`
                    : ''
                }
              </button>
            `;
          }).join('')}
        </nav>

        <div class="border-t border-slate-200 p-3 dark:border-[#262D3A]">
          <div class="mb-2 flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-medium text-slate-600 dark:bg-[#161B22] dark:text-slate-400">
            <span class="h-2 w-2 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-amber-500'}"></span>
            <span data-network-label>${isOnline ? 'Offline-First Pronto' : 'Operando Offline'}</span>
          </div>
          <p class="px-1 text-[10px] text-slate-400 dark:text-slate-500">
            100% local (IndexedDB) • LGPD • Zero nuvem
          </p>
        </div>
      </aside>

      <!-- Main Column -->
      <div class="flex min-h-dvh flex-col lg:pl-64">
        <!-- Sticky Top Header -->
        <header class="sticky top-0 z-20 flex h-14 items-center justify-between gap-2 border-b border-slate-300/90 bg-white/95 px-3 backdrop-blur sm:px-5 lg:h-16 dark:border-[#262D3A] dark:bg-[#11151C]/95">
          <div class="flex min-w-0 items-center gap-2.5 lg:hidden">
            <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-xs font-black text-white">AZ</div>
            <div class="min-w-0">
              <p class="truncate text-xs font-black tracking-tight text-slate-900 dark:text-white">AZ-PLAYBOOK</p>
              <p class="flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                <span class="h-1.5 w-1.5 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-amber-500'}"></span>
                <span data-network-label-mobile>${isOnline ? 'Offline Pronto' : 'Modo Offline'}</span>
              </p>
            </div>
          </div>

          <div class="hidden min-w-0 lg:block">
            <p class="truncate text-sm font-bold text-slate-900 dark:text-white">
              ${escapeHtml(NAV_ITEMS.find((n) => n.route === appState.route)?.label ?? 'AZ-PLAYBOOK')}
            </p>
          </div>

          <div class="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              data-open-az-command
              title="Abrir AZ-COMMAND"
              class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-orange-500 hover:text-orange-500 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-200 dark:hover:border-orange-500 dark:hover:text-orange-400"
            >
              ${icon('ExternalLink', 'h-3.5 w-3.5')}
              <span class="hidden sm:inline">Abrir AZ-COMMAND</span>
              <span class="sm:hidden">CMD</span>
            </button>

            <button
              type="button"
              data-nav-route="combo"
              title="Sincronizar Combo (JSON)"
              class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border ${
                appState.route === 'combo'
                  ? 'border-orange-500 bg-orange-500/15 text-orange-500'
                  : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-orange-500 hover:text-orange-500 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-200'
              } px-2.5 py-1.5 text-xs font-semibold transition"
            >
              ${icon('ArrowLeftRight', 'h-3.5 w-3.5')}
              <span class="hidden md:inline">Sync Combo</span>
            </button>

            <button
              type="button"
              data-toggle-theme
              aria-label="Alternar tema claro ou escuro"
              class="inline-flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-slate-300 bg-slate-50 text-slate-700 transition hover:bg-slate-200 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-200 dark:hover:bg-[#252E3F]"
            >
              ${icon(appState.theme === 'dark' ? 'Sun' : 'Moon', 'h-4 w-4')}
            </button>
          </div>
        </header>

        <!-- Dynamic View Container -->
        <main id="view-root" class="main-bottom-pad mx-auto w-full max-w-6xl flex-1 px-3 py-4 sm:px-5 lg:py-6"></main>
      </div>

      <!-- Fixed Mobile Bottom Navigation -->
      <nav
        class="pb-safe-nav fixed inset-x-0 bottom-0 z-30 border-t border-slate-300 bg-white/95 backdrop-blur lg:hidden dark:border-[#262D3A] dark:bg-[#11151C]/95"
        aria-label="Navegação inferior"
      >
        <div class="grid grid-cols-6 gap-0.5 px-1 pt-1">
          ${NAV_ITEMS.filter((i) => i.mobileVisible)
            .map((item) => {
              const active = appState.route === item.route;
              return `
                <button
                  type="button"
                  data-nav-route="${item.route}"
                  class="relative flex min-h-[54px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-bold transition ${
                    active
                      ? 'bg-orange-500/15 text-orange-600 dark:text-orange-400'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }"
                >
                  ${icon(item.iconName, 'h-5 w-5')}
                  <span class="truncate">${escapeHtml(item.shortLabel)}</span>
                  ${
                    item.route === 'whatsapp' && draftCount > 0
                      ? `<span class="absolute right-2 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[9px] font-bold text-white">${draftCount}</span>`
                      : ''
                  }
                </button>
              `;
            })
            .join('')}
        </div>
      </nav>
    </div>
  `;

  root.querySelectorAll<HTMLButtonElement>('[data-nav-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.navRoute as AppRoute | undefined;
      if (target) navigateTo(target);
    });
  });

  root.querySelector('[data-toggle-theme]')?.addEventListener('click', () => {
    toggleTheme();
  });

  root.querySelector('[data-open-az-command]')?.addEventListener('click', () => {
    if (cmdUrl) {
      try {
        const parsed = new URL(cmdUrl);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
          window.open(parsed.toString(), '_blank', 'noopener,noreferrer');
          return;
        }
      } catch {
        // invalid URL falls through
      }
      showToast('URL do AZ-COMMAND inválida. Ajuste em Combo & Configurações.', 'warning');
      navigateTo('combo');
    } else {
      showToast('Configure a URL do AZ-COMMAND para troca rápida.', 'info');
      navigateTo('combo');
    }
  });

  hydrateIcons(root);

  const viewRoot = root.querySelector<HTMLElement>('#view-root');
  if (!viewRoot) {
    throw new Error('Falha ao inicializar container principal #view-root');
  }
  return viewRoot;
}
