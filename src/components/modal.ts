import { escapeHtml } from '../core/formatters';
import { hydrateIcons, icon } from '../core/icons';

let activeBackdrop: HTMLElement | null = null;
let activeEscHandler: ((ev: KeyboardEvent) => void) | null = null;

export function closeModal(): void {
  if (activeEscHandler) {
    window.removeEventListener('keydown', activeEscHandler);
    activeEscHandler = null;
  }
  if (activeBackdrop) {
    activeBackdrop.remove();
    activeBackdrop = null;
  }
  document.body.style.overflow = '';
}

export function openModal(params: {
  title: string;
  subtitle?: string;
  bodyHtml: string;
  onMount?: (panel: HTMLElement, close: () => void) => void;
  wide?: boolean;
}): void {
  closeModal();

  const backdrop = document.createElement('div');
  backdrop.className = 'fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-[2px] sm:items-center sm:p-4';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', params.title);

  const widthClass = params.wide ? 'sm:max-w-2xl' : 'sm:max-w-lg';
  backdrop.innerHTML = `
    <div data-modal-panel class="flex max-h-[90dvh] w-full ${widthClass} flex-col rounded-t-3xl border border-slate-300 bg-white shadow-2xl sm:rounded-2xl dark:border-[#303949] dark:bg-[#161B22]">
      <div class="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-[#262D3A]">
        <div class="min-w-0">
          <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">${escapeHtml(params.title)}</h2>
          ${params.subtitle ? `<p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">${escapeHtml(params.subtitle)}</p>` : ''}
        </div>
        <button type="button" data-modal-close class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#252E3F] dark:hover:text-white" aria-label="Fechar">
          ${icon('X', 'h-5 w-5')}
        </button>
      </div>
      <div data-modal-body class="overflow-y-auto px-5 py-4">
        ${params.bodyHtml}
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);
  document.body.style.overflow = 'hidden';
  activeBackdrop = backdrop;

  hydrateIcons(backdrop);

  const closeBtn = backdrop.querySelector<HTMLButtonElement>('[data-modal-close]');
  closeBtn?.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (ev) => {
    if (ev.target === backdrop) closeModal();
  });

  activeEscHandler = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape') closeModal();
  };
  window.addEventListener('keydown', activeEscHandler);

  const panel = backdrop.querySelector<HTMLElement>('[data-modal-panel]');
  if (panel && params.onMount) {
    params.onMount(panel, closeModal);
  }
}

export function confirmDialog(params: {
  title: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
  onConfirm: () => void | Promise<void>;
}): void {
  openModal({
    title: params.title,
    bodyHtml: `
      <p class="text-sm text-slate-600 dark:text-slate-300">${escapeHtml(params.message)}</p>
      <div class="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button type="button" data-confirm-cancel class="az-btn-secondary w-full sm:w-auto">Cancelar</button>
        <button type="button" data-confirm-ok class="${params.danger ? 'az-btn-danger' : 'az-btn-primary'} w-full sm:w-auto">
          ${escapeHtml(params.confirmLabel ?? 'Confirmar')}
        </button>
      </div>
    `,
    onMount: (panel, close) => {
      panel.querySelector('[data-confirm-cancel]')?.addEventListener('click', close);
      panel.querySelector('[data-confirm-ok]')?.addEventListener('click', async () => {
        close();
        await params.onConfirm();
      });
    },
  });
}
