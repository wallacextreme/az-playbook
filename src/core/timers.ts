import { getActiveFollowUps, updateFollowUpStatus } from '../db/repository';
import type { ActiveFollowUp } from '../db/types';
import { formatCountdown, formatDuration } from './formatters';

const ALIGNMENT_TIMER_KEY = 'az_playbook_alignment_timer_v1';
const ALIGNMENT_DEFAULT_SECONDS = 300; // 5 minutes

interface AlignmentTimerState {
  remainingSec: number;
  running: boolean;
  startedAt: number | null;
}

interface CallStepTimerState {
  durationSec: number;
  remainingSec: number;
  running: boolean;
  startedAt: number | null;
  onTick?: (remainingSec: number) => void;
}

let masterIntervalId: number | null = null;
let cachedFollowUps: ActiveFollowUp[] = [];
let callStepTimer: CallStepTimerState = {
  durationSec: 10,
  remainingSec: 10,
  running: false,
  startedAt: null,
};
let alignmentListener: ((remainingSec: number, running: boolean) => void) | null = null;
let slaOverdueListener: ((item: ActiveFollowUp) => void) | null = null;

function playGentleBeep(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 660;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
  } catch {
    // Ignore audio restrictions silently
  }
}

function loadAlignmentTimer(): AlignmentTimerState {
  try {
    const raw = localStorage.getItem(ALIGNMENT_TIMER_KEY);
    if (!raw) return { remainingSec: ALIGNMENT_DEFAULT_SECONDS, running: false, startedAt: null };
    const parsed = JSON.parse(raw) as Partial<AlignmentTimerState>;
    const remainingSec =
      typeof parsed.remainingSec === 'number' && Number.isFinite(parsed.remainingSec)
        ? Math.max(0, parsed.remainingSec)
        : ALIGNMENT_DEFAULT_SECONDS;
    const running = Boolean(parsed.running) && typeof parsed.startedAt === 'number';
    return {
      remainingSec,
      running,
      startedAt: running ? (parsed.startedAt ?? Date.now()) : null,
    };
  } catch {
    return { remainingSec: ALIGNMENT_DEFAULT_SECONDS, running: false, startedAt: null };
  }
}

function saveAlignmentTimer(state: AlignmentTimerState): void {
  try {
    localStorage.setItem(ALIGNMENT_TIMER_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getAlignmentRemainingSeconds(): number {
  const state = loadAlignmentTimer();
  if (!state.running || state.startedAt === null) {
    return state.remainingSec;
  }
  const elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
  return Math.max(0, state.remainingSec - elapsed);
}

export function isAlignmentTimerRunning(): boolean {
  const state = loadAlignmentTimer();
  if (!state.running) return false;
  return getAlignmentRemainingSeconds() > 0;
}

export function startAlignmentTimer(): void {
  const current = getAlignmentRemainingSeconds();
  const base = current <= 0 ? ALIGNMENT_DEFAULT_SECONDS : current;
  saveAlignmentTimer({
    remainingSec: base,
    running: true,
    startedAt: Date.now(),
  });
  notifyAlignment();
}

export function pauseAlignmentTimer(): void {
  const remaining = getAlignmentRemainingSeconds();
  saveAlignmentTimer({
    remainingSec: remaining,
    running: false,
    startedAt: null,
  });
  notifyAlignment();
}

export function resetAlignmentTimer(): void {
  saveAlignmentTimer({
    remainingSec: ALIGNMENT_DEFAULT_SECONDS,
    running: false,
    startedAt: null,
  });
  notifyAlignment();
}

export function setAlignmentTimerListener(
  fn: ((remainingSec: number, running: boolean) => void) | null,
): void {
  alignmentListener = fn;
}

export function setSlaOverdueListener(fn: ((item: ActiveFollowUp) => void) | null): void {
  slaOverdueListener = fn;
}

function notifyAlignment(): void {
  const remaining = getAlignmentRemainingSeconds();
  const running = isAlignmentTimerRunning();
  if (alignmentListener) alignmentListener(remaining, running);

  document.querySelectorAll<HTMLElement>('[data-alignment-clock]').forEach((el) => {
    el.textContent = formatDuration(remaining);
    el.classList.toggle('text-red-500', remaining === 0);
    el.classList.toggle('text-amber-500', remaining > 0 && remaining <= 60);
    el.classList.toggle('text-emerald-600', remaining > 60 && running);
  });
}

export function startCallStepTimer(durationSec: number, onTick?: (remainingSec: number) => void): void {
  callStepTimer = {
    durationSec,
    remainingSec: durationSec,
    running: true,
    startedAt: Date.now(),
    onTick,
  };
  onTick?.(durationSec);
}

export function stopCallStepTimer(): void {
  callStepTimer = {
    ...callStepTimer,
    running: false,
    startedAt: null,
  };
}

export function getCallStepRemainingSeconds(): number {
  if (!callStepTimer.running || callStepTimer.startedAt === null) {
    return callStepTimer.remainingSec;
  }
  const elapsed = Math.floor((Date.now() - callStepTimer.startedAt) / 1000);
  return Math.max(0, callStepTimer.durationSec - elapsed);
}

export async function refreshFollowUpsCache(): Promise<ActiveFollowUp[]> {
  cachedFollowUps = await getActiveFollowUps();
  updateSlaDomNodes();
  return cachedFollowUps;
}

export function getCachedFollowUps(): ActiveFollowUp[] {
  return cachedFollowUps;
}

function updateSlaDomNodes(): void {
  const now = Date.now();
  const map = new Map<string, ActiveFollowUp>();
  cachedFollowUps.forEach((f) => map.set(f.id, f));

  document.querySelectorAll<HTMLElement>('[data-sla-countdown]').forEach((el) => {
    const id = el.dataset.slaCountdown;
    if (!id) return;
    const item = map.get(id);
    if (!item) return;
    const remainingMs = item.deadlineAt - now;
    el.textContent = formatCountdown(remainingMs);
  });

  document.querySelectorAll<HTMLElement>('[data-sla-card]').forEach((card) => {
    const id = card.dataset.slaCard;
    if (!id) return;
    const item = map.get(id);
    if (!item) return;
    const remainingMs = item.deadlineAt - now;
    const isLate = remainingMs <= 0;
    const isWarn = !isLate && remainingMs <= 60_000;
    card.classList.toggle('animate-crisis-pulse', isLate);
    card.classList.toggle('border-red-500', isLate);
    card.classList.toggle('border-amber-500', isWarn);
  });
}

async function tick(): Promise<void> {
  const now = Date.now();

  // 1. Update SLA Follow-ups without rebuilding DOM
  let changed = false;
  for (const item of cachedFollowUps) {
    if (item.status === 'PENDENTE' && item.deadlineAt <= now) {
      item.status = 'ATRASADO';
      changed = true;
      await updateFollowUpStatus(item.id, 'ATRASADO');
      playGentleBeep();
      slaOverdueListener?.(item);
    }
  }
  updateSlaDomNodes();
  if (changed) {
    document.querySelectorAll<HTMLElement>('[data-sla-status-badge]').forEach((badge) => {
      const id = badge.dataset.slaStatusBadge;
      const found = cachedFollowUps.find((f) => f.id === id);
      if (found && found.status === 'ATRASADO') {
        badge.textContent = 'ATRASADO';
        badge.className = 'inline-flex items-center rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-red-600 dark:text-red-300';
      }
    });
  }

  // 2. Update alignment 5-min timer
  const alignState = loadAlignmentTimer();
  if (alignState.running) {
    const rem = getAlignmentRemainingSeconds();
    notifyAlignment();
    if (rem === 0) {
      saveAlignmentTimer({ remainingSec: 0, running: false, startedAt: null });
      playGentleBeep();
    }
  }

  // 3. Update active call step timer
  if (callStepTimer.running) {
    const rem = getCallStepRemainingSeconds();
    callStepTimer.remainingSec = rem;
    callStepTimer.onTick?.(rem);
    if (rem === 0) {
      callStepTimer.running = false;
      callStepTimer.startedAt = null;
    }
  }
}

export function startMasterTimer(): void {
  if (masterIntervalId !== null) return;
  void refreshFollowUpsCache();
  masterIntervalId = window.setInterval(() => {
    void tick();
  }, 1000);
}

export function stopMasterTimer(): void {
  if (masterIntervalId !== null) {
    window.clearInterval(masterIntervalId);
    masterIntervalId = null;
  }
}
