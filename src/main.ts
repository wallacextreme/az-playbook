import './styles/main.css';
import { registerSW } from 'virtual:pwa-register';
import { renderShell } from './components/shell';
import { showToast } from './components/toast';
import { applyTheme, appState, subscribe } from './core/state';
import { setSlaOverdueListener, startMasterTimer } from './core/timers';
import { getOrCreateComboConfig } from './db/repository';
import { seedIfEmpty } from './db/seeds';
import { renderAlignmentLogisticsView } from './ui/alignmentLogisticsView';
import { renderCallsView } from './ui/callsView';
import { renderComboSettingsView } from './ui/comboSettingsView';
import { renderCrossSellView } from './ui/crossSellView';
import { renderHomeView } from './ui/homeView';
import { renderObjectionsView } from './ui/objectionsView';
import { renderWhatsappView } from './ui/whatsappView';

let appRoot: HTMLElement | null = null;
let renderSeq = 0;

async function renderCurrentView(): Promise<void> {
  if (!appRoot) return;
  const currentSeq = ++renderSeq;
  const viewRoot = renderShell(appRoot);

  switch (appState.route) {
    case 'home':
      await renderHomeView(viewRoot);
      break;
    case 'calls':
      await renderCallsView(viewRoot);
      break;
    case 'whatsapp':
      await renderWhatsappView(viewRoot);
      break;
    case 'cross-sell':
      await renderCrossSellView(viewRoot);
      break;
    case 'objections':
      await renderObjectionsView(viewRoot);
      break;
    case 'routine':
      await renderAlignmentLogisticsView(viewRoot);
      break;
    case 'combo':
      await renderComboSettingsView(viewRoot);
      break;
    default:
      await renderHomeView(viewRoot);
  }

  if (currentSeq !== renderSeq) return;
}

function updateNetworkIndicators(): void {
  const online = navigator.onLine;
  document.querySelectorAll<HTMLElement>('[data-network-label]').forEach((el) => {
    el.textContent = online ? 'Offline-First Pronto' : 'Operando Offline';
  });
  document.querySelectorAll<HTMLElement>('[data-network-label-mobile]').forEach((el) => {
    el.textContent = online ? 'Offline Pronto' : 'Modo Offline';
  });
}

async function bootstrap(): Promise<void> {
  applyTheme(appState.theme);
  appRoot = document.getElementById('app');
  if (!appRoot) return;

  try {
    await seedIfEmpty();
    appState.comboConfig = await getOrCreateComboConfig();
  } catch (err) {
    console.error('Erro ao inicializar IndexedDB:', err);
    showToast('Erro ao carregar banco local (IndexedDB).', 'error', 5000);
  }

  setSlaOverdueListener((item) => {
    showToast(`SLA estourou: ${item.clientName} (${item.partSummary})`, 'error', 5000);
  });

  startMasterTimer();

  subscribe('route', () => {
    void renderCurrentView();
  });
  subscribe('theme', () => {
    void renderCurrentView();
  });
  subscribe('quoteDraft', () => {
    // Badge update on next route render
  });

  window.addEventListener('online', () => {
    updateNetworkIndicators();
    showToast('Conexão restabelecida.', 'info');
  });
  window.addEventListener('offline', () => {
    updateNetworkIndicators();
    showToast('Sem internet — operando 100% offline!', 'warning');
  });

  registerSW({
    immediate: true,
    onOfflineReady() {
      showToast('AZ-PLAYBOOK pronto para uso 100% offline!', 'success');
    },
    onNeedRefresh() {
      showToast('Nova versão disponível. Atualize para carregar.', 'info', 4000);
    },
  });

  await renderCurrentView();
}

void bootstrap();
