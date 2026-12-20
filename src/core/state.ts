import type { AppRoute, ComboSyncConfig, CrossSellItem, PriorityClient } from '../db/types';

export type ThemeMode = 'dark' | 'light';

const THEME_KEY = 'az_playbook_theme';

export interface AppState {
  route: AppRoute;
  theme: ThemeMode;
  selectedClient: PriorityClient | null;
  quoteCrossSellDraft: CrossSellItem[];
  whatsappInitialTab: 'builder' | 'SLA_3MIN' | 'CONFIRMACAO_TECNICA' | 'FOLLOWUP_20MIN' | 'CRISE' | 'CAMPANHA';
  routineInitialTab: 'alignment' | 'logistics';
  comboConfig: ComboSyncConfig | null;
  searchQuery: string;
}

function loadInitialTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // ignore
  }
  return 'dark';
}

export const appState: AppState = {
  route: 'home',
  theme: loadInitialTheme(),
  selectedClient: null,
  quoteCrossSellDraft: [],
  whatsappInitialTab: 'builder',
  routineInitialTab: 'alignment',
  comboConfig: null,
  searchQuery: '',
};

type Listener = () => void;
const listeners = new Map<string, Set<Listener>>();

export function subscribe(topic: string, fn: Listener): () => void {
  let set = listeners.get(topic);
  if (!set) {
    set = new Set();
    listeners.set(topic, set);
  }
  set.add(fn);
  return () => {
    set?.delete(fn);
  };
}

export function emit(topic: string): void {
  listeners.get(topic)?.forEach((fn) => fn());
}

export function applyTheme(theme: ThemeMode): void {
  appState.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#111318' : '#F3F4F6');
  }
  emit('theme');
}

export function toggleTheme(): void {
  applyTheme(appState.theme === 'dark' ? 'light' : 'dark');
}

export function navigateTo(route: AppRoute): void {
  appState.route = route;
  emit('route');
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}

export function selectPriorityClient(client: PriorityClient | null): void {
  appState.selectedClient = client;
  emit('client');
}

export function addCrossSellToQuoteDraft(item: CrossSellItem): void {
  const exists = appState.quoteCrossSellDraft.some((d) => d.id === item.id);
  if (!exists) {
    appState.quoteCrossSellDraft.push(item);
    emit('quoteDraft');
  }
}

export function removeCrossSellFromQuoteDraft(id: string): void {
  appState.quoteCrossSellDraft = appState.quoteCrossSellDraft.filter((d) => d.id !== id);
  emit('quoteDraft');
}

export function clearCrossSellQuoteDraft(): void {
  appState.quoteCrossSellDraft = [];
  emit('quoteDraft');
}
