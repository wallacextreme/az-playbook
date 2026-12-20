import { confirmDialog } from '../components/modal';
import { showToast } from '../components/toast';
import {
  buildDailyActivityExport,
  buildFullPlaybookBackup,
  ECOSYSTEM_SCHEMA_VERSION,
  parseAzCommandBackup,
  restoreFullPlaybookBackup,
  triggerJsonDownload,
  type ParsedCommandImport,
} from '../core/comboSync';
import { escapeHtml, formatDateTimeBR, formatPhoneDisplay, getTodayISO } from '../core/formatters';
import { hydrateIcons, icon } from '../core/icons';
import { invalidateSearchIndex } from '../core/search';
import { appState } from '../core/state';
import { getOrCreateComboConfig, saveComboConfig } from '../db/repository';
import { resetToFactorySeeds } from '../db/seeds';

let pendingImport: ParsedCommandImport | null = null;

export async function renderComboSettingsView(container: HTMLElement): Promise<void> {
  const config = await getOrCreateComboConfig();
  appState.comboConfig = config;

  const emQueda = config.importedPriorityClients.filter((c) => c.status === 'EM_QUEDA').length;
  const racInativo = config.importedPriorityClients.filter((c) => c.status === 'RAC_INATIVO').length;

  container.innerHTML = `
    <div class="space-y-4">
      <section class="az-card p-4">
        <div class="mb-3 flex items-center gap-2.5">
          <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500">
            ${icon('ArrowLeftRight', 'h-5 w-5')}
          </span>
          <div>
            <h1 class="text-base font-black text-slate-900 dark:text-white">Configurações &amp; Combo (${ECOSYSTEM_SCHEMA_VERSION})</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">Integração 100% offline via JSON entre AZ-COMMAND e AZ-PLAYBOOK.</p>
          </div>
        </div>

        <form data-combo-config-form class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div class="sm:col-span-3">
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              URL do AZ-COMMAND (para botão de troca rápida no topo)
            </label>
            <input type="url" name="azCommandUrl" value="${escapeHtml(config.azCommandUrl)}" placeholder="https://seu-az-command.exemplo ou http://localhost:5173" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Nome da Loja ({{loja}})</label>
            <input type="text" name="defaultStoreName" value="${escapeHtml(config.defaultStoreName)}" class="az-input" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">Coordenador / Vendedor ({{coordenador}})</label>
            <input type="text" name="defaultCoordinatorName" value="${escapeHtml(config.defaultCoordinatorName)}" class="az-input" />
          </div>
          <div class="flex items-end">
            <button type="submit" class="az-btn-primary w-full text-xs">
              ${icon('Check', 'h-4 w-4')} Salvar Configurações
            </button>
          </div>
        </form>
      </section>

      <!-- Import Clients from AZ-COMMAND -->
      <section class="az-card p-4">
        <div class="mb-3">
          <h2 class="text-sm font-bold text-slate-900 dark:text-white">Importar Carteira do AZ-COMMAND</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400">
            Aceita o backup JSON do AZ-COMMAND (<code>clients</code>, <code>data.clients</code> ou <code>tables.clients</code>) destacando oficinas <strong>EM_QUEDA</strong> e <strong>RAC_INATIVO</strong>.
          </p>
        </div>

        <div class="flex flex-col gap-3">
          <label class="az-btn-secondary w-full cursor-pointer sm:w-fit text-xs">
            ${icon('Upload', 'h-4 w-4')} Escolher arquivo JSON do AZ-COMMAND
            <input type="file" accept=".json,application/json" data-cmd-file class="hidden" />
          </label>

          <details class="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#2A3342] dark:bg-[#11151C]">
            <summary class="cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-300">Ou colar o conteúdo JSON manualmente</summary>
            <textarea data-cmd-paste rows="4" class="az-input mt-2 font-mono text-xs" placeholder='{"schema":"az-ecosystem-v1","clients":[{"name":"Oficina Exemplo","contactName":"João","phone":"11999990000","status":"RAC_INATIVO"}]}'></textarea>
            <button type="button" data-cmd-parse-paste class="az-btn-secondary mt-2 text-xs">Analisar JSON Colado</button>
          </details>

          ${
            pendingImport
              ? `
                <div class="rounded-xl border border-orange-500/40 bg-orange-500/10 p-3.5">
                  <p class="text-sm font-bold text-slate-900 dark:text-white">
                    Prévia pronta: ${pendingImport.clients.length} oficina(s) detectada(s)
                  </p>
                  <p class="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    RAC Inativo: <strong class="text-red-500">${pendingImport.racInativoCount}</strong> •
                    Em Queda: <strong class="text-amber-500">${pendingImport.emQuedaCount}</strong> •
                    Schema: <code>${escapeHtml(pendingImport.sourceSchema)}</code>
                    ${pendingImport.todayTargets ? ` • Metas do dia detectadas!` : ''}
                  </p>
                  <div class="mt-3 flex flex-wrap gap-2">
                    <button type="button" data-cmd-confirm-import class="az-btn-primary text-xs">
                      ${icon('CheckCircle2', 'h-4 w-4')} Confirmar Importação
                    </button>
                    <button type="button" data-cmd-cancel-import class="az-btn-secondary text-xs">Cancelar</button>
                  </div>
                </div>
              `
              : ''
          }
        </div>

        <div class="mt-4 border-t border-slate-200 pt-3 dark:border-[#262D3A]">
          <div class="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-slate-800 dark:text-slate-100">
              Carteira Ativa Local (${config.importedPriorityClients.length})
            </span>
            <span class="text-slate-500 dark:text-slate-400">
              ${racInativo} RAC • ${emQueda} Em Queda
              ${config.lastImportedAt ? ` • Importado em ${formatDateTimeBR(config.lastImportedAt)}` : ''}
            </span>
          </div>
          <div class="max-h-60 space-y-1.5 overflow-y-auto pr-1">
            ${config.importedPriorityClients
              .map(
                (cli) => `
                <div class="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-[#11151C]">
                  <div class="min-w-0">
                    <p class="truncate font-bold text-slate-900 dark:text-white">
                      ${cli.tier ? `<span class="mr-1 rounded bg-orange-500/15 px-1 py-0.5 text-[9px] font-black text-orange-600 dark:text-orange-300">${escapeHtml(cli.tier)}</span>` : ''}${escapeHtml(cli.name)}
                    </p>
                    <p class="truncate text-slate-500 dark:text-slate-400">
                      ${escapeHtml(cli.contactName)}${cli.phone ? ` • ${escapeHtml(formatPhoneDisplay(cli.phone))}` : ''}${cli.region ? ` • ${escapeHtml(cli.region)}` : ''}${typeof cli.compDeltaPct === 'number' ? ` • Comp: ${cli.compDeltaPct > 0 ? '+' : ''}${cli.compDeltaPct}%` : ''}
                    </p>
                  </div>
                  <span class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                    cli.status === 'RAC_INATIVO'
                      ? 'bg-red-500/20 text-red-600 dark:text-red-300'
                      : cli.status === 'EM_QUEDA'
                        ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                        : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  }">${escapeHtml(cli.status)}</span>
                </div>
              `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Export Daily Activities & Full Backup -->
      <section class="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div class="az-card p-4">
          <h2 class="text-sm font-bold text-slate-900 dark:text-white">Exportar Dia para AZ-COMMAND</h2>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Gera pacote JSON <code>${ECOSYSTEM_SCHEMA_VERSION}</code> com <code>calls</code> e <code>dailyHuddles</code> concluídos na data.
          </p>
          <div class="mt-3 flex flex-wrap gap-2">
            <input type="date" data-export-date value="${getTodayISO()}" class="az-input flex-1 !min-w-[140px]" />
            <button type="button" data-export-daily class="az-btn-primary text-xs">
              ${icon('FileJson', 'h-4 w-4')} Exportar Dia
            </button>
          </div>
        </div>

        <div class="az-card p-4">
          <h2 class="text-sm font-bold text-slate-900 dark:text-white">Backup Completo do AZ-PLAYBOOK</h2>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Exporta ou restaura todas as 9 tabelas locais (scripts, templates, matriz, objeções, sessões e histórico).
          </p>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" data-backup-export class="az-btn-secondary flex-1 text-xs">
              ${icon('Download', 'h-4 w-4')} Baixar Backup
            </button>
            <label class="az-btn-secondary flex-1 cursor-pointer text-xs">
              ${icon('Upload', 'h-4 w-4')} Restaurar
              <input type="file" accept=".json,application/json" data-backup-restore class="hidden" />
            </label>
          </div>
        </div>
      </section>

      <!-- Factory Reset -->
      <section class="az-card flex flex-wrap items-center justify-between gap-3 border-amber-500/30 p-4">
        <div>
          <h2 class="text-sm font-bold text-slate-900 dark:text-white">Restaurar Conteúdo Padrão de Fábrica</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400">Recarrega os seeds originais de scripts, templates, venda agregada, objeções e logística (não apaga suas ligações).</p>
        </div>
        <button type="button" data-reset-seeds class="az-btn-secondary text-xs text-amber-600 dark:text-amber-400">
          ${icon('RotateCcw', 'h-4 w-4')} Restaurar Seeds
        </button>
      </section>

      <section class="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-500 dark:border-[#262D3A] dark:bg-[#11151C] dark:text-slate-400">
        <p class="flex items-center gap-2 font-bold text-slate-700 dark:text-slate-200">
          ${icon('ShieldCheck', 'h-4 w-4 text-emerald-500')} Privacidade &amp; LGPD (Zero Custo)
        </p>
        <p class="mt-1">
          Todos os dados ficam exclusivamente no IndexedDB do seu dispositivo. Sem backend pago, sem nuvem externa e sem telemetria.
        </p>
      </section>
    </div>
  `;

  container.querySelector<HTMLFormElement>('[data-combo-config-form]')?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget as HTMLFormElement);
    const updated = {
      ...config,
      azCommandUrl: String(fd.get('azCommandUrl') ?? '').trim(),
      defaultStoreName: String(fd.get('defaultStoreName') ?? '').trim() || 'AZ Autopeças B2B',
      defaultCoordinatorName: String(fd.get('defaultCoordinatorName') ?? '').trim() || 'Coordenador',
    };
    await saveComboConfig(updated);
    appState.comboConfig = updated;
    showToast('Configurações do combo salvas!', 'success');
    void renderComboSettingsView(container);
  });

  const handleCommandJsonText = (raw: string): void => {
    try {
      pendingImport = parseAzCommandBackup(raw);
      showToast(`${pendingImport.clients.length} oficinas encontradas. Confirme a importação.`, 'info');
      void renderComboSettingsView(container);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Erro ao ler JSON.';
      showToast(msg, 'error', 4000);
    }
  };

  container.querySelector<HTMLInputElement>('[data-cmd-file]')?.addEventListener('change', async (ev) => {
    const file = (ev.currentTarget as HTMLInputElement).files?.[0];
    if (!file) return;
    const text = await file.text();
    handleCommandJsonText(text);
  });

  container.querySelector('[data-cmd-parse-paste]')?.addEventListener('click', () => {
    const ta = container.querySelector<HTMLTextAreaElement>('[data-cmd-paste]');
    if (!ta?.value.trim()) {
      showToast('Cole um JSON antes de analisar.', 'warning');
      return;
    }
    handleCommandJsonText(ta.value);
  });

  container.querySelector('[data-cmd-confirm-import]')?.addEventListener('click', async () => {
    if (!pendingImport) return;
    const updated = {
      ...config,
      importedPriorityClients: pendingImport.clients,
      ...(pendingImport.todayTargets ? { todayTargets: pendingImport.todayTargets } : {}),
      lastImportedAt: Date.now(),
    };
    await saveComboConfig(updated);
    appState.comboConfig = updated;
    pendingImport = null;
    showToast('Carteira do AZ-COMMAND importada com sucesso!', 'success');
    void renderComboSettingsView(container);
  });

  container.querySelector('[data-cmd-cancel-import]')?.addEventListener('click', () => {
    pendingImport = null;
    void renderComboSettingsView(container);
  });

  container.querySelector('[data-export-daily]')?.addEventListener('click', async () => {
    const dateVal = container.querySelector<HTMLInputElement>('[data-export-date]')?.value || getTodayISO();
    const pkg = await buildDailyActivityExport(dateVal);
    triggerJsonDownload(`az-playbook-sync-${dateVal}.json`, pkg);
    showToast(`Pacote do dia (${pkg.payload.calls.length} ligações, ${pkg.payload.huddles.length} alinhamentos) exportado!`, 'success');
  });

  container.querySelector('[data-backup-export]')?.addEventListener('click', async () => {
    const pkg = await buildFullPlaybookBackup();
    triggerJsonDownload(`az-playbook-backup-${getTodayISO()}.json`, pkg);
    showToast('Backup completo salvo!', 'success');
  });

  container.querySelector<HTMLInputElement>('[data-backup-restore]')?.addEventListener('change', async (ev) => {
    const file = (ev.currentTarget as HTMLInputElement).files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = await restoreFullPlaybookBackup(text);
      appState.comboConfig = await getOrCreateComboConfig();
      showToast(`Backup restaurado (${result.totalRecords} registros)!`, 'success');
      void renderComboSettingsView(container);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Falha ao restaurar backup.';
      showToast(msg, 'error', 4000);
    }
  });

  container.querySelector('[data-reset-seeds]')?.addEventListener('click', () => {
    confirmDialog({
      title: 'Restaurar seeds de fábrica?',
      message: 'Isso substituirá scripts, templates WhatsApp, matriz de venda agregada, objeções e protocolos logísticos pelos originais.',
      confirmLabel: 'Restaurar Seeds',
      danger: true,
      onConfirm: async () => {
        await resetToFactorySeeds();
        invalidateSearchIndex();
        showToast('Conteúdo padrão restaurado!', 'success');
        void renderComboSettingsView(container);
      },
    });
  });

  hydrateIcons(container);
}
