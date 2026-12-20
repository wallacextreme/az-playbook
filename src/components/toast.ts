import { escapeHtml } from '../core/formatters';
import { hydrateIcons, icon, type IconName } from '../core/icons';

export type ToastTone = 'success' | 'warning' | 'error' | 'info';

let container: HTMLElement | null = null;

function ensureContainer(): HTMLElement {
  if (container && document.body.contains(container)) return container;
  const el = document.createElement('div');
  el.id = 'az-toast-root';
  el.className = 'pointer-events-none fixed inset-x-3 top-16 z-50 flex flex-col items-center gap-2 sm:inset-x-auto sm:right-5 sm:top-20 sm:items-end';
  el.setAttribute('aria-live', 'polite');
  document.body.appendChild(el);
  container = el;
  return el;
}

export function showToast(message: string, tone: ToastTone = 'success', durationMs = 2600): void {
  const root = ensureContainer();
  const styles: Record<ToastTone, { bg: string; iconName: IconName }> = {
    success: {
      bg: 'border-emerald-500/50 bg-emerald-600 text-white shadow-lg shadow-emerald-950/30',
      iconName: 'CheckCircle2',
    },
    warning: {
      bg: 'border-amber-400/60 bg-amber-500 text-slate-950 shadow-lg shadow-amber-950/30',
      iconName: 'AlertTriangle',
    },
    error: {
      bg: 'border-red-400/60 bg-red-600 text-white shadow-lg shadow-red-950/30',
      iconName: 'ShieldAlert',
    },
    info: {
      bg: 'border-slate-500/50 bg-slate-900 text-slate-100 shadow-lg dark:border-[#3A455A] dark:bg-[#1E2634]',
      iconName: 'Zap',
    },
  };

  const cfg = styles[tone];
  const toast = document.createElement('div');
  toast.className = `pointer-events-auto flex w-full max-w-sm items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${cfg.bg}`;
  toast.innerHTML = `${icon(cfg.iconName, 'h-4 w-4 shrink-0')}<span>${escapeHtml(message)}</span>`;
  root.appendChild(toast);
  hydrateIcons(toast);

  window.setTimeout(() => {
    toast.classList.add('opacity-0', '-translate-y-2');
    window.setTimeout(() => toast.remove(), 220);
  }, durationMs);
}
