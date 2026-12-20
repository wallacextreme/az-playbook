import { confirmDialog, openModal } from '../components/modal';
import { showToast } from '../components/toast';
import { escapeHtml, formatTimeBR, normalizeText } from '../core/formatters';
import { hydrateIcons, icon } from '../core/icons';
import { interpolatePreviewHtml, interpolateText } from '../core/interpolator';
import { invalidateSearchIndex } from '../core/search';
import { appState } from '../core/state';
import { buildWhatsAppUrl, copyToClipboard } from '../core/whatsapp';
import {
  createId,
  deleteObjection,
  getAllObjections,
  getOrCreateComboConfig,
  saveObjection,
} from '../db/repository';
import type { ObjectionCategory, ObjectionItem } from '../db/types';

const OBJ_FILTERS: Array<{ id: 'ALL' | ObjectionCategory; label: string }> = [
  { id: 'ALL', label: 'Todas' },
  { id: 'PRECO', label: 'Preço' },
  { id: 'TEMPO', label: 'Sem Tempo' },
  { id: 'CONCORRENTE', label: 'Fornecedor Fixo' },
  { id: 'DESCONTO', label: 'Desconto' },
  { id: 'PECA_ERRADA', label: 'Peça Errada' },
  { id: 'ATRASO', label: 'Atraso' },
  { id: 'COMP_NEGATIVO', label: 'Oficina Sumiu / RAC' },
];

let selectedFilter: 'ALL' | ObjectionCategory = 'ALL';
let searchText = '';

function openObjectionEditor(existing: ObjectionItem | null, onSaved: () => void): void {
  const obj = existing ?? {
    id: '',
    category: 'PRECO' as ObjectionCategory,
    triggerPhrase: '',
    rootCause: '',
    responseScript: '',
    counterOffer: '',
    keywords: [],
  };

  openModal({
    title: existing ? 'Editar Objeção / Crise' : 'Nova Objeção / Crise',
    subtitle: 'Variáveis suportadas: {{contato}}, {{oficina}}, {{horario}}.',
    wide: true,
    bodyHtml: `
      <form data-obj-form class="space-y-3">
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Tipo</label>
          <select name="category" class="az-input">
            ${OBJ_FILTERS.filter((f) => f.id !== 'ALL')
              .map((f) => `<option value="${f.id}" ${obj.category === f.id ? 'selected' : ''}>${f.label}</option>`)
              .join('')}
          </select>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">O que o cliente disse</label>
          <input type="text" name="triggerPhrase" value="${escapeHtml(obj.triggerPhrase)}" required class="az-input" placeholder='Ex: "Frete tá caro pra uma peça só."' />
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">O que está por trás</label>
          <textarea name="rootCause" rows="2" required class="az-input text-xs">${escapeHtml(obj.rootCause)}</textarea>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Resposta Pronta</label>
          <textarea name="responseScript" rows="3" required class="az-input text-xs">${escapeHtml(obj.responseScript)}</textarea>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Contrapartida / Próximo Passo</label>
          <textarea name="counterOffer" rows="2" required class="az-input text-xs">${escapeHtml(obj.counterOffer)}</textarea>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Palavras-chave (vírgula)</label>
          <input type="text" name="keywords" value="${escapeHtml(obj.keywords.join(', '))}" class="az-input" placeholder="frete, taxa, entrega" />
        </div>
        <div class="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button type="button" data-obj-cancel class="az-btn-secondary">Cancelar</button>
          <button type="submit" class="az-btn-primary">Salvar Objeção</button>
        </div>
      </form>
    `,
    onMount: (panel, close) => {
      panel.querySelector('[data-obj-cancel]')?.addEventListener('click', close);
      panel.querySelector<HTMLFormElement>('[data-obj-form]')?.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.currentTarget as HTMLFormElement);
        const category = String(fd.get('category')) as ObjectionCategory;
        const triggerPhrase = String(fd.get('triggerPhrase') ?? '').trim();
        const rawKw = String(fd.get('keywords') ?? '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

        const record: ObjectionItem = {
          id: existing?.id || createId('obj'),
          category,
          triggerPhrase,
          rootCause: String(fd.get('rootCause') ?? '').trim(),
          responseScript: String(fd.get('responseScript') ?? '').trim(),
          counterOffer: String(fd.get('counterOffer') ?? '').trim(),
          keywords: rawKw.length > 0 ? rawKw : [normalizeText(category)],
        };
        await saveObjection(record);
        invalidateSearchIndex();
        close();
        showToast('Objeção salva no IndexedDB!', 'success');
        onSaved();
      });
    },
  });
}

function matches(item: ObjectionItem, cat: 'ALL' | ObjectionCategory, qRaw: string): boolean {
  if (cat !== 'ALL' && item.category !== cat) return false;
  const q = normalizeText(qRaw);
  if (!q) return true;
  const hay = normalizeText(
    `${item.triggerPhrase} ${item.rootCause} ${item.responseScript} ${item.counterOffer} ${item.keywords.join(' ')} ${item.category}`,
  );
  return hay.includes(q);
}

export async function renderObjectionsView(container: HTMLElement): Promise<void> {
  const [items, config] = await Promise.all([getAllObjections(), getOrCreateComboConfig()]);
  appState.comboConfig = config;

  const client = appState.selectedClient;
  const vars = {
    contato: client?.contactName || undefined,
    nome: client?.contactName || undefined,
    oficina: client?.name || undefined,
    loja: config.defaultStoreName,
    coordenador: config.defaultCoordinatorName,
    horario: formatTimeBR(new Date(Date.now() + 25 * 60_000)),
  };

  const filtered = items.filter((i) => matches(i, selectedFilter, searchText));

  const renderCards = (list: ObjectionItem[]): string => {
    if (list.length === 0) {
      return `<div class="az-card col-span-full p-6 text-center text-sm text-slate-500 dark:text-slate-400">Nenhuma objeção encontrada.</div>`;
    }
    return list
      .map((obj) => {
        const isCrisis = obj.category === 'PECA_ERRADA' || obj.category === 'ATRASO';
        const label = OBJ_FILTERS.find((f) => f.id === obj.category)?.label ?? obj.category;
        const resolved = interpolateText(obj.responseScript, vars);
        return `
          <article class="az-card flex flex-col justify-between gap-3 p-4 ${isCrisis ? 'border-red-500/40' : ''}">
            <div class="space-y-2.5">
              <div class="flex items-start justify-between gap-2">
                <span class="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                  isCrisis
                    ? 'bg-red-500/20 text-red-600 dark:text-red-300'
                    : obj.category === 'COMP_NEGATIVO'
                      ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                      : 'bg-orange-500/15 text-orange-600 dark:text-orange-300'
                }">${escapeHtml(label)}</span>
                <div class="flex items-center gap-1">
                  <button type="button" data-obj-edit="${escapeHtml(obj.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-[#252E3F] dark:hover:text-white" title="Editar">
                    ${icon('Pencil', 'h-4 w-4')}
                  </button>
                  <button type="button" data-obj-del="${escapeHtml(obj.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-500/15 hover:text-red-500" title="Excluir">
                    ${icon('Trash2', 'h-4 w-4')}
                  </button>
                </div>
              </div>

              <!-- 1. What client said -->
              <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#2A3342] dark:bg-[#11151C]">
                <p class="text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">O que o cliente disse</p>
                <p class="mt-0.5 text-sm font-black text-slate-900 dark:text-white">"${escapeHtml(obj.triggerPhrase)}"</p>
              </div>

              <!-- 2. Root cause -->
              <div class="px-1">
                <p class="text-[10px] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">O que está por trás</p>
                <p class="mt-0.5 text-xs text-slate-600 dark:text-slate-300">${escapeHtml(obj.rootCause)}</p>
              </div>

              <!-- 3. Ready response -->
              <div class="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">
                <p class="text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Resposta Pronta</p>
                <p class="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-100">${interpolatePreviewHtml(obj.responseScript, vars)}</p>
              </div>

              <!-- 4. Counter-offer -->
              <div class="rounded-xl border border-orange-500/30 bg-orange-500/10 p-3">
                <p class="text-[10px] font-bold uppercase tracking-wide text-orange-700 dark:text-orange-300">Contrapartida / Próximo Passo</p>
                <p class="mt-0.5 text-xs font-medium text-slate-800 dark:text-slate-100">${escapeHtml(obj.counterOffer)}</p>
              </div>
            </div>

            <div class="flex gap-2">
              <button type="button" data-obj-copy="${escapeHtml(obj.id)}" class="az-btn-secondary flex-1 text-xs">
                ${icon('Copy', 'h-4 w-4')} Copiar Resposta
              </button>
              <a href="${escapeHtml(buildWhatsAppUrl(client?.phone ?? '', resolved))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp text-xs">
                ${icon('MessageCircle', 'h-4 w-4')} Zap
              </a>
            </div>
          </article>
        `;
      })
      .join('');
  };

  container.innerHTML = `
    <div class="space-y-4">
      <section class="az-card p-4">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Banco de Objeções &amp; Gestão de Crises</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">${items.length} respostas prontas para ligação, balcão e WhatsApp.</p>
          </div>
          <button type="button" data-new-obj class="az-btn-primary !min-h-[40px] !px-3 text-xs">
            ${icon('Plus', 'h-4 w-4')} Nova Objeção
          </button>
        </div>

        <div class="relative">
          <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            ${icon('Search', 'h-4 w-4')}
          </span>
          <input type="search" data-obj-search value="${escapeHtml(searchText)}" placeholder="Buscar: caro, desconto, atraso, errada, boleto..." class="az-input !pl-10" />
        </div>

        <div class="az-scroll-x mt-3 flex items-center gap-1.5 pb-0.5">
          ${OBJ_FILTERS.map(
            (f) => `
              <button
                type="button"
                data-obj-filter="${f.id}"
                class="min-h-[38px] shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  selectedFilter === f.id
                    ? 'bg-orange-500 text-white'
                    : 'border border-slate-300 bg-slate-50 text-slate-700 hover:border-orange-500 dark:border-[#303949] dark:bg-[#11151C] dark:text-slate-300'
                }"
              >${f.label}</button>
            `,
          ).join('')}
        </div>
      </section>

      <section data-obj-list class="grid grid-cols-1 gap-3 lg:grid-cols-2">
        ${renderCards(filtered)}
      </section>
    </div>
  `;

  const bindCards = (): void => {
    container.querySelectorAll<HTMLButtonElement>('[data-obj-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const found = items.find((i) => i.id === btn.dataset.objCopy);
        if (!found) return;
        const ok = await copyToClipboard(interpolateText(found.responseScript, vars));
        showToast(ok ? 'Resposta copiada!' : 'Falha ao copiar.', ok ? 'success' : 'error');
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-obj-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = items.find((i) => i.id === btn.dataset.objEdit);
        if (found) openObjectionEditor(found, () => void renderObjectionsView(container));
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-obj-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = items.find((i) => i.id === btn.dataset.objDel);
        if (!found) return;
        confirmDialog({
          title: 'Excluir objeção?',
          message: `Remover "${found.triggerPhrase}"?`,
          confirmLabel: 'Excluir',
          danger: true,
          onConfirm: async () => {
            await deleteObjection(found.id);
            invalidateSearchIndex();
            showToast('Objeção removida.', 'info');
            void renderObjectionsView(container);
          },
        });
      });
    });

    hydrateIcons(container);
  };

  container.querySelector('[data-new-obj]')?.addEventListener('click', () => {
    openObjectionEditor(null, () => void renderObjectionsView(container));
  });

  container.querySelectorAll<HTMLButtonElement>('[data-obj-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedFilter = (btn.dataset.objFilter as 'ALL' | ObjectionCategory) ?? 'ALL';
      void renderObjectionsView(container);
    });
  });

  const listWrap = container.querySelector<HTMLElement>('[data-obj-list]');
  container.querySelector<HTMLInputElement>('[data-obj-search]')?.addEventListener('input', (ev) => {
    searchText = (ev.currentTarget as HTMLInputElement).value;
    if (listWrap) {
      listWrap.innerHTML = renderCards(items.filter((i) => matches(i, selectedFilter, searchText)));
      bindCards();
    }
  });

  bindCards();
}
