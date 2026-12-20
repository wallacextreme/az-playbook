import { confirmDialog, openModal } from '../components/modal';
import { showToast } from '../components/toast';
import { escapeHtml, formatTimeBR, parseCurrencyInput } from '../core/formatters';
import { hydrateIcons, icon } from '../core/icons';
import { interpolatePreviewHtml, interpolateText } from '../core/interpolator';
import { invalidateSearchIndex } from '../core/search';
import {
  addCrossSellToQuoteDraft,
  appState,
  clearCrossSellQuoteDraft,
  removeCrossSellFromQuoteDraft,
  selectPriorityClient,
} from '../core/state';
import { refreshFollowUpsCache } from '../core/timers';
import { buildWhatsAppUrl, composeStructuredQuote, copyToClipboard } from '../core/whatsapp';
import {
  createFollowUp,
  createId,
  deleteWhatsappTemplate,
  getAllCrossSell,
  getAllWhatsappTemplates,
  getOrCreateComboConfig,
  incrementTemplateUsage,
  saveWhatsappTemplate,
} from '../db/repository';
import type { WhatsappCategory, WhatsappTemplate } from '../db/types';

type WaTab = 'builder' | 'SLA_3MIN' | 'CONFIRMACAO_TECNICA' | 'FOLLOWUP_20MIN' | 'CRISE' | 'CAMPANHA';

const WA_TABS: Array<{ id: WaTab; label: string }> = [
  { id: 'builder', label: 'Montador Orçamento' },
  { id: 'SLA_3MIN', label: 'Trava SLA <3m' },
  { id: 'CONFIRMACAO_TECNICA', label: 'Validação Técnica' },
  { id: 'FOLLOWUP_20MIN', label: 'Follow-up 20m' },
  { id: 'CRISE', label: 'Entrega & Crise' },
  { id: 'CAMPANHA', label: 'Campanhas' },
];

const WA_CATEGORY_LABELS: Record<WhatsappCategory, string> = {
  SLA_3MIN: 'Trava de SLA (< 3 min)',
  CONFIRMACAO_TECNICA: 'Validação Técnica',
  ORCAMENTO: 'Orçamento',
  FOLLOWUP_20MIN: 'Follow-up 20 min',
  ATRASO_ENTREGA: 'Atraso de Entrega',
  TROCA_CRISE: 'Troca / Crise',
  CAMPANHA: 'Campanha / RAC',
};

let activeTab: WaTab | null = null;
const builderDraft = {
  partName: '',
  brand: '',
  applicationConfirmed: '',
  priceRaw: '',
  deliveryEta: '40 min na próxima rota',
};

function openTemplateEditor(existing: WhatsappTemplate | null, onSaved: () => void): void {
  const defaultCat: WhatsappCategory =
    activeTab && activeTab !== 'builder' && activeTab !== 'CRISE' ? activeTab : 'SLA_3MIN';
  const tpl = existing ?? {
    id: '',
    category: defaultCat,
    title: '',
    body: '',
    usageCount: 0,
  };

  openModal({
    title: existing ? 'Editar Template WhatsApp' : 'Novo Template WhatsApp',
    subtitle: 'Use {{contato}}, {{oficina}}, {{peca}}, {{marca}}, {{valor}}, {{prazo}}, {{horario}}, {{loja}}',
    bodyHtml: `
      <form data-wa-tpl-form class="space-y-3">
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Momento / Categoria</label>
          <select name="category" class="az-input">
            ${(Object.keys(WA_CATEGORY_LABELS) as WhatsappCategory[])
              .map((c) => `<option value="${c}" ${tpl.category === c ? 'selected' : ''}>${WA_CATEGORY_LABELS[c]}</option>`)
              .join('')}
          </select>
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Título</label>
          <input type="text" name="title" value="${escapeHtml(tpl.title)}" required placeholder="Ex: Confirmação rápida de chassi" class="az-input" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Mensagem</label>
          <textarea name="body" rows="6" required class="az-input text-sm" placeholder="Fala {{contato}}! ...">${escapeHtml(tpl.body)}</textarea>
        </div>
        <div class="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
          <button type="button" data-tpl-cancel class="az-btn-secondary">Cancelar</button>
          <button type="submit" class="az-btn-primary">Salvar Template</button>
        </div>
      </form>
    `,
    onMount: (panel, close) => {
      panel.querySelector('[data-tpl-cancel]')?.addEventListener('click', close);
      panel.querySelector<HTMLFormElement>('[data-wa-tpl-form]')?.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.currentTarget as HTMLFormElement);
        const category = String(fd.get('category')) as WhatsappCategory;
        const record: WhatsappTemplate = {
          id: existing?.id || createId('zap'),
          category,
          title: String(fd.get('title') ?? '').trim(),
          body: String(fd.get('body') ?? '').trim(),
          usageCount: existing?.usageCount ?? 0,
        };
        await saveWhatsappTemplate(record);
        invalidateSearchIndex();
        close();
        showToast('Template WhatsApp salvo!', 'success');
        onSaved();
      });
    },
  });
}

async function openCrossSellPicker(onPicked: () => void): Promise<void> {
  const combos = await getAllCrossSell();
  openModal({
    title: 'Puxar Venda Agregada',
    subtitle: 'Selecione o combo técnico para anexar ao orçamento.',
    wide: true,
    bodyHtml: `
      <div class="space-y-2">
        ${combos
          .map((item) => {
            const added = appState.quoteCrossSellDraft.some((d) => d.id === item.id);
            return `
              <div class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#2A3342] dark:bg-[#11151C]">
                <div class="min-w-0">
                  <p class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(item.mainPart)}</p>
                  <p class="truncate text-xs text-slate-500 dark:text-slate-400">${escapeHtml(item.relatedItems.join(', '))}</p>
                </div>
                <button type="button" data-pick-cs="${escapeHtml(item.id)}" class="${added ? 'az-btn-secondary' : 'az-btn-primary'} shrink-0 !min-h-[38px] !px-3 text-xs">
                  ${added ? 'Incluído' : '+ Incluir'}
                </button>
              </div>
            `;
          })
          .join('')}
      </div>
    `,
    onMount: (panel, close) => {
      panel.querySelectorAll<HTMLButtonElement>('[data-pick-cs]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = combos.find((c) => c.id === btn.dataset.pickCs);
          if (!found) return;
          addCrossSellToQuoteDraft(found);
          showToast(`${found.mainPart} anexado ao orçamento!`, 'success');
          close();
          onPicked();
        });
      });
    },
  });
}

function getNextMotoboyTime(): string {
  const d = new Date(Date.now() + 25 * 60_000);
  return formatTimeBR(d);
}

export async function renderWhatsappView(container: HTMLElement): Promise<void> {
  if (!activeTab) activeTab = appState.whatsappInitialTab;
  const [templates, config] = await Promise.all([
    getAllWhatsappTemplates(),
    getOrCreateComboConfig(),
  ]);
  appState.comboConfig = config;

  const client = appState.selectedClient;
  const ctxOffice = client?.name ?? '';
  const ctxContact = client?.contactName ?? '';
  const ctxPhone = client?.phone ?? '';

  const getVars = () => ({
    oficina: ctxOffice || undefined,
    contato: ctxContact || undefined,
    nome: ctxContact || undefined,
    peca: builderDraft.partName || undefined,
    marca: builderDraft.brand || undefined,
    valor: parseCurrencyInput(builderDraft.priceRaw) > 0 ? `R$ ${builderDraft.priceRaw}` : undefined,
    prazo: builderDraft.deliveryEta || undefined,
    aplicacao: builderDraft.applicationConfirmed || undefined,
    coordenador: config.defaultCoordinatorName,
    loja: config.defaultStoreName,
    horario: getNextMotoboyTime(),
  });

  const composeCurrentQuote = (): string =>
    composeStructuredQuote({
      storeName: config.defaultStoreName,
      clientName: ctxOffice,
      contactName: ctxContact,
      partName: builderDraft.partName,
      brand: builderDraft.brand,
      applicationConfirmed: builderDraft.applicationConfirmed,
      priceValue: parseCurrencyInput(builderDraft.priceRaw),
      deliveryEta: builderDraft.deliveryEta,
      crossSellNotes: appState.quoteCrossSellDraft.map(
        (c) => `${c.mainPart}: ${c.relatedItems.slice(0, 3).join(', ')}`,
      ),
    });

  const tabTemplates = templates.filter((t) => {
    if (activeTab === 'CRISE') {
      return t.category === 'ATRASO_ENTREGA' || t.category === 'TROCA_CRISE';
    }
    if (activeTab === 'builder') {
      return t.category === 'ORCAMENTO';
    }
    return t.category === activeTab;
  });

  container.innerHTML = `
    <div class="space-y-4">
      <section class="az-card p-4">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Central WhatsApp — SLA &lt; 3 min</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">1 toque para copiar ou abrir direto no <code>wa.me/55...</code></p>
          </div>
          <button type="button" data-new-wa-tpl class="az-btn-primary !min-h-[40px] !px-3 text-xs">
            ${icon('Plus', 'h-4 w-4')} Novo Template
          </button>
        </div>

        <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <select data-wa-client-select class="az-input">
            <option value="">Oficina rápida (AZ-COMMAND)</option>
            ${config.importedPriorityClients
              .map(
                (cli) => `<option value="${escapeHtml(cli.id)}" ${client?.id === cli.id ? 'selected' : ''}>${escapeHtml(cli.name)}</option>`,
              )
              .join('')}
          </select>
          <input type="text" data-wa-contact value="${escapeHtml(ctxContact)}" placeholder="Contato ({{contato}})" class="az-input" />
          <input type="tel" data-wa-phone value="${escapeHtml(ctxPhone)}" placeholder="WhatsApp 11999999999" class="az-input" />
        </div>
      </section>

      <!-- Tabs -->
      <div class="az-scroll-x flex items-center gap-2 pb-1">
        ${WA_TABS.map(
          (tab) => `
            <button
              type="button"
              data-wa-tab="${tab.id}"
              class="min-h-[42px] shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                activeTab === tab.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'border border-slate-300 bg-white text-slate-700 hover:border-emerald-500 dark:border-[#303949] dark:bg-[#161B22] dark:text-slate-200'
              }"
            >${tab.label}</button>
          `,
        ).join('')}
      </div>

      <!-- Structured Quote Builder -->
      ${
        activeTab === 'builder'
          ? `
            <section class="az-card p-4">
              <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 class="text-sm font-bold text-slate-900 dark:text-white">Montador de Orçamento Estruturado</h2>
                <button type="button" data-pick-crosssell class="az-btn-secondary !min-h-[38px] !px-3 text-xs text-orange-600 dark:text-orange-400">
                  ${icon('Layers', 'h-3.5 w-3.5')} Puxar Venda Agregada
                </button>
              </div>

              <div class="grid grid-cols-1 gap-3 lg:grid-cols-2">
                <div class="space-y-3">
                  <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Oficina / Cliente</label>
                    <input type="text" data-q-office value="${escapeHtml(ctxOffice)}" placeholder="Ex: Oficina Progresso" class="az-input" />
                  </div>
                  <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Peça</label>
                      <input type="text" data-q-part value="${escapeHtml(builderDraft.partName)}" placeholder="Ex: Kit Pastilha Dianteira" class="az-input" />
                    </div>
                    <div>
                      <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Marca</label>
                      <input type="text" data-q-brand value="${escapeHtml(builderDraft.brand)}" placeholder="Ex: Cobreq / Fras-le" class="az-input" />
                    </div>
                  </div>
                  <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Aplicação Confirmada</label>
                    <input type="text" data-q-app value="${escapeHtml(builderDraft.applicationConfirmed)}" placeholder="Ex: Onix 1.0 8V 2018 c/ ABS (chassi OK)" class="az-input" />
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    <div>
                      <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Valor (R$)</label>
                      <input type="text" inputmode="decimal" data-q-price value="${escapeHtml(builderDraft.priceRaw)}" placeholder="149,90" class="az-input" />
                    </div>
                    <div>
                      <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Prazo Motoboy</label>
                      <input type="text" data-q-eta value="${escapeHtml(builderDraft.deliveryEta)}" placeholder="40 min" class="az-input" />
                    </div>
                  </div>

                  ${
                    appState.quoteCrossSellDraft.length > 0
                      ? `
                        <div class="rounded-xl border border-orange-500/30 bg-orange-500/10 p-3">
                          <div class="mb-2 flex items-center justify-between">
                            <span class="text-xs font-bold text-orange-600 dark:text-orange-300">Venda Agregada Anexada (${appState.quoteCrossSellDraft.length})</span>
                            <button type="button" data-q-clear-cs class="text-[11px] font-semibold text-slate-500 hover:text-red-500">Limpar</button>
                          </div>
                          <div class="flex flex-wrap gap-1.5">
                            ${appState.quoteCrossSellDraft
                              .map(
                                (item) => `
                                <span class="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 dark:bg-[#161B22] dark:text-slate-100">
                                  ${escapeHtml(item.mainPart)}
                                  <button type="button" data-q-rm-cs="${escapeHtml(item.id)}" class="text-slate-400 hover:text-red-500" aria-label="Remover">&times;</button>
                                </span>
                              `,
                              )
                              .join('')}
                          </div>
                        </div>
                      `
                      : ''
                  }
                </div>

                <!-- Live Preview -->
                <div class="flex flex-col justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5">
                  <div>
                    <p class="mb-2 text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Prévia da Mensagem</p>
                    <pre data-q-preview class="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-slate-800 dark:text-slate-100">${escapeHtml(composeCurrentQuote())}</pre>
                  </div>
                  <div class="mt-4 flex flex-col gap-2 sm:flex-row">
                    <button type="button" data-q-copy class="az-btn-secondary flex-1 text-xs">
                      ${icon('Copy', 'h-4 w-4')} Copiar
                    </button>
                    <a data-q-wa href="${escapeHtml(buildWhatsAppUrl(ctxPhone, composeCurrentQuote()))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp flex-1 text-xs">
                      ${icon('MessageCircle', 'h-4 w-4')} Abrir WhatsApp
                    </a>
                  </div>
                  <button type="button" data-q-create-fup class="az-btn-primary mt-2 w-full text-xs">
                    ${icon('Timer', 'h-4 w-4')} Criar Alerta Follow-up 20 min no Radar
                  </button>
                </div>
              </div>
            </section>
          `
          : ''
      }

      <!-- Templates List -->
      <section class="grid grid-cols-1 gap-3 md:grid-cols-2">
        ${tabTemplates
          .map(
            (tpl) => `
            <article class="az-card flex flex-col justify-between gap-3 p-4">
              <div>
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <span class="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">
                      ${WA_CATEGORY_LABELS[tpl.category]}
                    </span>
                    <h3 class="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(tpl.title)}</h3>
                  </div>
                  <div class="flex items-center gap-1">
                    <button type="button" data-edit-tpl="${escapeHtml(tpl.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-[#252E3F] dark:hover:text-white" title="Editar">
                      ${icon('Pencil', 'h-4 w-4')}
                    </button>
                    <button type="button" data-del-tpl="${escapeHtml(tpl.id)}" class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-500/15 hover:text-red-500" title="Excluir">
                      ${icon('Trash2', 'h-4 w-4')}
                    </button>
                  </div>
                </div>
                <div data-tpl-preview="${escapeHtml(tpl.id)}" class="mt-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-[#11151C] dark:text-slate-200">
                  ${interpolatePreviewHtml(tpl.body, getVars())}
                </div>
                <p class="mt-1.5 text-[10px] text-slate-400">Copiado/usado: ${tpl.usageCount}x</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <button type="button" data-copy-tpl="${escapeHtml(tpl.id)}" class="az-btn-secondary flex-1 text-xs">
                  ${icon('Copy', 'h-4 w-4')} Copiar${tpl.category === 'FOLLOWUP_20MIN' ? ' + SLA 20m' : ''}
                </button>
                <a data-wa-tpl="${escapeHtml(tpl.id)}" href="${escapeHtml(buildWhatsAppUrl(ctxPhone, interpolateText(tpl.body, getVars())))}" target="_blank" rel="noopener noreferrer" class="az-btn-whatsapp text-xs">
                  ${icon('MessageCircle', 'h-4 w-4')} WhatsApp
                </a>
              </div>
            </article>
          `,
          )
          .join('')}
      </section>
    </div>
  `;

  const clientSelect = container.querySelector<HTMLSelectElement>('[data-wa-client-select]');
  const contactInput = container.querySelector<HTMLInputElement>('[data-wa-contact]');
  const phoneInput = container.querySelector<HTMLInputElement>('[data-wa-phone]');
  const qOfficeInput = container.querySelector<HTMLInputElement>('[data-q-office]');

  const syncLivePreview = (): void => {
    const currContact = contactInput?.value.trim() || '';
    const currPhone = phoneInput?.value.trim() || '';
    const currOffice = qOfficeInput?.value.trim() || ctxOffice;
    const vars = {
      oficina: currOffice || undefined,
      contato: currContact || undefined,
      nome: currContact || undefined,
      peca: builderDraft.partName || undefined,
      marca: builderDraft.brand || undefined,
      valor: parseCurrencyInput(builderDraft.priceRaw) > 0 ? `R$ ${builderDraft.priceRaw}` : undefined,
      prazo: builderDraft.deliveryEta || undefined,
      aplicacao: builderDraft.applicationConfirmed || undefined,
      coordenador: config.defaultCoordinatorName,
      loja: config.defaultStoreName,
      horario: getNextMotoboyTime(),
    };

    const previewEl = container.querySelector<HTMLElement>('[data-q-preview]');
    const qWa = container.querySelector<HTMLAnchorElement>('[data-q-wa]');
    if (previewEl) {
      const msg = composeStructuredQuote({
        storeName: config.defaultStoreName,
        clientName: currOffice,
        contactName: currContact,
        partName: builderDraft.partName,
        brand: builderDraft.brand,
        applicationConfirmed: builderDraft.applicationConfirmed,
        priceValue: parseCurrencyInput(builderDraft.priceRaw),
        deliveryEta: builderDraft.deliveryEta,
        crossSellNotes: appState.quoteCrossSellDraft.map(
          (c) => `${c.mainPart}: ${c.relatedItems.slice(0, 3).join(', ')}`,
        ),
      });
      previewEl.textContent = msg;
      if (qWa) qWa.href = buildWhatsAppUrl(currPhone, msg);
    }

    tabTemplates.forEach((tpl) => {
      const el = container.querySelector<HTMLElement>(`[data-tpl-preview="${tpl.id}"]`);
      if (el) el.innerHTML = interpolatePreviewHtml(tpl.body, vars);
      const waLink = container.querySelector<HTMLAnchorElement>(`[data-wa-tpl="${tpl.id}"]`);
      if (waLink) waLink.href = buildWhatsAppUrl(currPhone, interpolateText(tpl.body, vars));
    });
  };

  clientSelect?.addEventListener('change', () => {
    const found = config.importedPriorityClients.find((c) => c.id === clientSelect.value) ?? null;
    selectPriorityClient(found);
    if (contactInput) contactInput.value = found?.contactName ?? '';
    if (phoneInput) phoneInput.value = found?.phone ?? '';
    if (qOfficeInput) qOfficeInput.value = found?.name ?? '';
    syncLivePreview();
  });

  contactInput?.addEventListener('input', syncLivePreview);
  phoneInput?.addEventListener('input', syncLivePreview);
  qOfficeInput?.addEventListener('input', syncLivePreview);

  container.querySelector('[data-q-part]')?.addEventListener('input', (ev) => {
    builderDraft.partName = (ev.currentTarget as HTMLInputElement).value;
    syncLivePreview();
  });
  container.querySelector('[data-q-brand]')?.addEventListener('input', (ev) => {
    builderDraft.brand = (ev.currentTarget as HTMLInputElement).value;
    syncLivePreview();
  });
  container.querySelector('[data-q-app]')?.addEventListener('input', (ev) => {
    builderDraft.applicationConfirmed = (ev.currentTarget as HTMLInputElement).value;
    syncLivePreview();
  });
  container.querySelector('[data-q-price]')?.addEventListener('input', (ev) => {
    builderDraft.priceRaw = (ev.currentTarget as HTMLInputElement).value;
    syncLivePreview();
  });
  container.querySelector('[data-q-eta]')?.addEventListener('input', (ev) => {
    builderDraft.deliveryEta = (ev.currentTarget as HTMLInputElement).value;
    syncLivePreview();
  });

  container.querySelector('[data-pick-crosssell]')?.addEventListener('click', () => {
    void openCrossSellPicker(() => void renderWhatsappView(container));
  });

  container.querySelector('[data-q-clear-cs]')?.addEventListener('click', () => {
    clearCrossSellQuoteDraft();
    void renderWhatsappView(container);
  });

  container.querySelectorAll<HTMLButtonElement>('[data-q-rm-cs]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.qRmCs) removeCrossSellFromQuoteDraft(btn.dataset.qRmCs);
      void renderWhatsappView(container);
    });
  });

  container.querySelector('[data-q-copy]')?.addEventListener('click', async () => {
    const text = container.querySelector<HTMLElement>('[data-q-preview]')?.textContent ?? composeCurrentQuote();
    const ok = await copyToClipboard(text);
    showToast(ok ? 'Orçamento estruturado copiado!' : 'Falha ao copiar.', ok ? 'success' : 'error');
  });

  container.querySelector('[data-q-create-fup]')?.addEventListener('click', async () => {
    await createFollowUp({
      clientName: qOfficeInput?.value.trim() || ctxOffice || 'Cliente Balcão',
      phone: phoneInput?.value.trim() || ctxPhone,
      partSummary: builderDraft.partName || 'Orçamento enviado',
      type: 'FOLLOWUP_ORCAMENTO_20MIN',
      durationMinutes: 20,
    });
    await refreshFollowUpsCache();
    showToast('Alerta de Follow-up 20 min criado no Radar!', 'success');
  });

  container.querySelectorAll<HTMLButtonElement>('[data-wa-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = (btn.dataset.waTab as WaTab) ?? 'builder';
      appState.whatsappInitialTab = activeTab;
      void renderWhatsappView(container);
    });
  });

  container.querySelector('[data-new-wa-tpl]')?.addEventListener('click', () => {
    openTemplateEditor(null, () => void renderWhatsappView(container));
  });

  container.querySelectorAll<HTMLButtonElement>('[data-edit-tpl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = templates.find((t) => t.id === btn.dataset.editTpl);
      if (found) openTemplateEditor(found, () => void renderWhatsappView(container));
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-del-tpl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = templates.find((t) => t.id === btn.dataset.delTpl);
      if (!found) return;
      confirmDialog({
        title: 'Excluir template?',
        message: `Remover "${found.title}"?`,
        confirmLabel: 'Excluir',
        danger: true,
        onConfirm: async () => {
          await deleteWhatsappTemplate(found.id);
          invalidateSearchIndex();
          showToast('Template excluído.', 'info');
          void renderWhatsappView(container);
        },
      });
    });
  });

  container.querySelectorAll<HTMLButtonElement>('[data-copy-tpl]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const found = templates.find((t) => t.id === btn.dataset.copyTpl);
      if (!found) return;
      const text = interpolateText(found.body, {
        oficina: qOfficeInput?.value.trim() || ctxOffice || undefined,
        contato: contactInput?.value.trim() || ctxContact || undefined,
        nome: contactInput?.value.trim() || ctxContact || undefined,
        peca: builderDraft.partName || undefined,
        marca: builderDraft.brand || undefined,
        valor: parseCurrencyInput(builderDraft.priceRaw) > 0 ? `R$ ${builderDraft.priceRaw}` : undefined,
        prazo: builderDraft.deliveryEta || undefined,
        coordenador: config.defaultCoordinatorName,
        loja: config.defaultStoreName,
        horario: getNextMotoboyTime(),
      });
      const ok = await copyToClipboard(text);
      await incrementTemplateUsage(found.id);

      if (found.category === 'FOLLOWUP_20MIN') {
        await createFollowUp({
          clientName: qOfficeInput?.value.trim() || ctxOffice || 'Cliente Balcão',
          phone: phoneInput?.value.trim() || ctxPhone,
          partSummary: builderDraft.partName || found.title,
          type: 'FOLLOWUP_ORCAMENTO_20MIN',
          durationMinutes: 20,
        });
        await refreshFollowUpsCache();
        showToast('Copiado + alerta de 20 min criado no Radar!', 'success');
      } else {
        showToast(ok ? 'Mensagem copiada!' : 'Falha ao copiar.', ok ? 'success' : 'error');
      }
      void renderWhatsappView(container);
    });
  });

  container.querySelectorAll<HTMLAnchorElement>('[data-wa-tpl]').forEach((link) => {
    link.addEventListener('click', () => {
      const id = link.dataset.waTpl;
      if (id) void incrementTemplateUsage(id);
    });
  });

  hydrateIcons(container);
}
