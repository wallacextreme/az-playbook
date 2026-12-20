import { confirmDialog, openModal } from '../components/modal';
import { showToast } from '../components/toast';
import { escapeHtml, normalizeText } from '../core/formatters';
import { hydrateIcons, icon } from '../core/icons';
import { invalidateSearchIndex } from '../core/search';
import { addCrossSellToQuoteDraft, appState, navigateTo } from '../core/state';
import { copyToClipboard } from '../core/whatsapp';
import { createId, deleteCrossSell, getAllCrossSell, saveCrossSell } from '../db/repository';
import type { CrossSellCategory, CrossSellItem } from '../db/types';

const CS_CATEGORIES: Array<{ id: 'ALL' | CrossSellCategory; label: string }> = [
  { id: 'ALL', label: 'Todos' },
  { id: 'FREIO', label: 'Freio' },
  { id: 'MOTOR', label: 'Motor' },
  { id: 'REVISAO', label: 'Revisão' },
  { id: 'SUSPENSAO', label: 'Suspensão' },
  { id: 'ELETRICA', label: 'Elétrica' },
  { id: 'ARREFECIMENTO', label: 'Arrefecimento' },
  { id: 'EMBREAGEM', label: 'Embreagem' },
];

let selectedCategory: 'ALL' | CrossSellCategory = 'ALL';
let searchFilter = '';

function openCrossSellEditor(existing: CrossSellItem | null, onSaved: () => void): void {
  const item = existing ?? {
    id: '',
    mainPart: '',
    keywords: [],
    category: 'FREIO' as CrossSellCategory,
    relatedItems: [],
    technicalReason: '',
    pitchPhrase: '',
  };

  openModal({
    title: existing ? 'Editar Combo de Venda Agregada' : 'Novo Combo de Venda Agregada',
    subtitle: 'Salvo localmente no IndexedDB.',
    bodyHtml: `
      <form data-cs-form class="space-y-3">
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Peça Principal</label>
            <input type="text" name="mainPart" value="${escapeHtml(item.mainPart)}" required placeholder="Ex: Caixa de Direção" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Sistema</label>
            <select name="category" class="az-input">
              ${CS_CATEGORIES.filter((c) => c.id !== 'ALL')
                .map((c) => `<option value="${c.id}" ${item.category === c.id ? 'selected' : ''}>${c.label}</option>`)
                .join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Peças Complementares (separadas por vírgula)</label>
          <input type="text" name="relatedItems" value="${escapeHtml(item.relatedItems.join(', '))}" required placeholder="Ex: Fluido ATF, Coifas, Terminais" class="az-input" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Palavras-chave (vírgula)</label>
          <input type="text" name="keywords" value="${escapeHtml(item.keywords.join(', '))}" placeholder="Ex: direcao, hidraulica, vazamento" class="az-input" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Argumento Técnico (proteção de garantia)</label>
          <textarea name="technicalReason" rows="2" required class="az-input text-xs">${escapeHtml(item.technicalReason)}</textarea>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Frase Pronta (Balcão / WhatsApp)</label>
          <textarea name="pitchPhrase" rows="2" required class="az-input text-xs">${escapeHtml(item.pitchPhrase)}</textarea>
        </div>
        <div class="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button type="button" data-cs-cancel class="az-btn-secondary">Cancelar</button>
          <button type="submit" class="az-btn-primary">Salvar Combo</button>
        </div>
      </form>
    `,
    onMount: (panel, close) => {
      panel.querySelector('[data-cs-cancel]')?.addEventListener('click', close);
      panel.querySelector<HTMLFormElement>('[data-cs-form]')?.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.currentTarget as HTMLFormElement);
        const mainPart = String(fd.get('mainPart') ?? '').trim();
        const category = String(fd.get('category')) as CrossSellCategory;
        const relatedItems = String(fd.get('relatedItems') ?? '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        const rawKw = String(fd.get('keywords') ?? '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        const keywords = rawKw.length > 0 ? rawKw : [normalizeText(mainPart)];

        const record: CrossSellItem = {
          id: existing?.id || createId('cs'),
          mainPart,
          category,
          relatedItems,
          keywords,
          technicalReason: String(fd.get('technicalReason') ?? '').trim(),
          pitchPhrase: String(fd.get('pitchPhrase') ?? '').trim(),
        };
        await saveCrossSell(record);
        invalidateSearchIndex();
        close();
        showToast('Combo de venda agregada salvo!', 'success');
        onSaved();
      });
    },
  });
}

function matchesFilter(item: CrossSellItem, cat: 'ALL' | CrossSellCategory, query: string): boolean {
  if (cat !== 'ALL' && item.category !== cat) return false;
  const q = normalizeText(query);
  if (!q) return true;
  const hay = normalizeText(
    `${item.mainPart} ${item.category} ${item.keywords.join(' ')} ${item.relatedItems.join(' ')} ${item.technicalReason}`,
  );
  return hay.includes(q);
}

export async function renderCrossSellView(container: HTMLElement): Promise<void> {
  const items = await getAllCrossSell();
  const filtered = items.filter((item) => matchesFilter(item, selectedCategory, searchFilter));

  container.innerHTML = `
    <div class="space-y-4">
      <section class="az-card p-4">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Matriz de Venda Agregada (Cross-Sell Técnico)</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">${items.length} combos técnicos prontos • Protege garantia e aumenta ticket médio.</p>
          </div>
          <button type="button" data-new-cs class="az-btn-primary !min-h-[40px] !px-3 text-xs">
            ${icon('Plus', 'h-4 w-4')} Novo Combo
          </button>
        </div>

        <div class="relative">
          <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            ${icon('Search', 'h-4 w-4')}
          </span>
          <input type="search" data-cs-search value="${escapeHtml(searchFilter)}" placeholder="Buscar peça principal: pastilha, correia, embreagem, óleo..." class="az-input !pl-10" />
        </div>

        <div class="az-scroll-x mt-3 flex items-center gap-1.5 pb-0.5">
          ${CS_CATEGORIES.map(
            (cat) => `
              <button
                type="button"
                data-cs-cat="${cat.id}"
                class="min-h-[38px] shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  selectedCategory === cat.id
                    ? 'bg-orange-500 text-white'
                    : 'border border-slate-300 bg-slate-50 text-slate-700 hover:border-orange-500 dark:border-[#303949] dark:bg-[#11151C] dark:text-slate-300'
                }"
              >${cat.label}</button>
            `,
          ).join('')}
        </div>
      </section>

      <section data-cs-list class="grid grid-cols-1 gap-3 md:grid-cols-2">
        ${renderCardsHtml(filtered)}
      </section>
    </div>
  `;

  const bindCardActions = (): void => {
    container.querySelectorAll<HTMLButtonElement>('[data-cs-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const found = items.find((i) => i.id === btn.dataset.csCopy);
        if (!found) return;
        const ok = await copyToClipboard(found.pitchPhrase);
        showToast(ok ? 'Frase de venda agregada copiada!' : 'Falha ao copiar.', ok ? 'success' : 'error');
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-cs-add-quote]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = items.find((i) => i.id === btn.dataset.csAddQuote);
        if (!found) return;
        addCrossSellToQuoteDraft(found);
        showToast(`"${found.mainPart}" enviado ao Orçamento WhatsApp!`, 'success');
        appState.whatsappInitialTab = 'builder';
        navigateTo('whatsapp');
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-cs-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = items.find((i) => i.id === btn.dataset.csEdit);
        if (found) openCrossSellEditor(found, () => void renderCrossSellView(container));
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-cs-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = items.find((i) => i.id === btn.dataset.csDel);
        if (!found) return;
        confirmDialog({
          title: 'Excluir combo?',
          message: `Remover o combo "${found.mainPart}"?`,
          confirmLabel: 'Excluir',
          danger: true,
          onConfirm: async () => {
            await deleteCrossSell(found.id);
            invalidateSearchIndex();
            showToast('Combo removido.', 'info');
            void renderCrossSellView(container);
          },
        });
      });
    });

    hydrateIcons(container);
  };

  container.querySelector('[data-new-cs]')?.addEventListener('click', () => {
    openCrossSellEditor(null, () => void renderCrossSellView(container));
  });

  container.querySelectorAll<HTMLButtonElement>('[data-cs-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCategory = (btn.dataset.csCat as 'ALL' | CrossSellCategory) ?? 'ALL';
      void renderCrossSellView(container);
    });
  });

  const listWrap = container.querySelector<HTMLElement>('[data-cs-list]');
  container.querySelector<HTMLInputElement>('[data-cs-search]')?.addEventListener('input', (ev) => {
    searchFilter = (ev.currentTarget as HTMLInputElement).value;
    if (listWrap) {
      listWrap.innerHTML = renderCardsHtml(items.filter((i) => matchesFilter(i, selectedCategory, searchFilter)));
      bindCardActions();
    }
  });

  bindCardActions();
}

function renderCardsHtml(filtered: CrossSellItem[]): string {
  if (filtered.length === 0) {
    return `<div class="az-card col-span-full p-6 text-center text-sm text-slate-500 dark:text-slate-400">Nenhum combo encontrado para esse filtro.</div>`;
  }

  return filtered
    .map(
      (item) => `
      <article class="az-card flex flex-col justify-between gap-3 p-4">
        <div class="space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="rounded-md bg-orange-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-orange-600 dark:text-orange-300">
                ${escapeHtml(item.category)}
              </span>
              <h2 class="mt-1 text-base font-black text-slate-900 dark:text-white">${escapeHtml(item.mainPart)}</h2>
            </div>
            <div class="flex items-center gap-1">
              <button type="button" data-cs-edit="${escapeHtml(item.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-[#252E3F] dark:hover:text-white" title="Editar">
                ${icon('Pencil', 'h-4 w-4')}
              </button>
              <button type="button" data-cs-del="${escapeHtml(item.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-500/15 hover:text-red-500" title="Excluir">
                ${icon('Trash2', 'h-4 w-4')}
              </button>
            </div>
          </div>

          <div>
            <p class="mb-1 text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Peças Complementares</p>
            <div class="flex flex-wrap gap-1.5">
              ${item.relatedItems
                .map(
                  (rel) => `<span class="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">+ ${escapeHtml(rel)}</span>`,
                )
                .join('')}
            </div>
          </div>

          <div class="rounded-xl bg-slate-50 p-2.5 text-xs text-slate-600 dark:bg-[#11151C] dark:text-slate-300">
            <span class="font-bold text-slate-800 dark:text-slate-100">Por que protege a garantia: </span>
            ${escapeHtml(item.technicalReason)}
          </div>

          <div class="rounded-xl border border-orange-500/25 bg-orange-500/5 p-2.5 text-xs italic text-slate-800 dark:text-slate-100">
            "${escapeHtml(item.pitchPhrase)}"
          </div>
        </div>

        <div class="flex flex-col gap-2 sm:flex-row">
          <button type="button" data-cs-copy="${escapeHtml(item.id)}" class="az-btn-secondary flex-1 text-xs">
            ${icon('Copy', 'h-4 w-4')} Copiar Frase
          </button>
          <button type="button" data-cs-add-quote="${escapeHtml(item.id)}" class="az-btn-whatsapp flex-1 text-xs">
            ${icon('MessageCircle', 'h-4 w-4')} Adicionar ao Orçamento
          </button>
        </div>
      </article>
    `,
    )
    .join('');
}
