import { useSyncExternalStore } from 'react';
import type { Achievement } from './lib/achievements';
import { todayKey, type DateKey } from './lib/dates';
import { initialProgress, unlockAchievements, type Progress } from './lib/progress';
import { loadProgress, saveProgress } from './lib/storage';

// ---- Toasts ---------------------------------------------------------------

export interface Toast {
  id: number;
  kind: 'xp' | 'achievement' | 'info' | 'error';
  text: string;
  icon?: string;
}

let toasts: Toast[] = [];
let toastSeq = 0;
const toastListeners = new Set<() => void>();
const emitToasts = () => toastListeners.forEach((l) => l());

export function pushToast(t: Omit<Toast, 'id'>, ms = 3500) {
  const id = ++toastSeq;
  toasts = [...toasts, { ...t, id }];
  emitToasts();
  setTimeout(() => {
    toasts = toasts.filter((x) => x.id !== id);
    emitToasts();
  }, ms);
}

export function useToasts(): Toast[] {
  return useSyncExternalStore(
    (l) => (toastListeners.add(l), () => toastListeners.delete(l)),
    () => toasts,
  );
}

// ---- Progress -------------------------------------------------------------

let progress: Progress = typeof localStorage === 'undefined' ? initialProgress() : loadProgress();
const listeners = new Set<() => void>();
let warnedSaveFailure = false;

function commit(next: Progress) {
  progress = next;
  if (!saveProgress(progress) && !warnedSaveFailure) {
    warnedSaveFailure = true;
    pushToast({ kind: 'error', text: 'Couldn’t save progress (private browsing?). Export a backup in Settings.' }, 6000);
  }
  listeners.forEach((l) => l());
}

/** Apply a pure update, then unlock any newly earned achievements and persist. */
export function updateProgress(fn: (p: Progress, today: DateKey) => Progress): Achievement[] {
  const today = todayKey();
  const { progress: next, unlocked } = unlockAchievements(fn(progress, today), today);
  commit(next);
  for (const a of unlocked) {
    pushToast({ kind: 'achievement', icon: a.icon, text: `Achievement unlocked: ${a.name}` }, 5000);
  }
  return unlocked;
}

export function replaceProgress(p: Progress) {
  commit(p);
}

export function getProgress(): Progress {
  return progress;
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => progress,
  );
}

// Keep tabs/windows in sync.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === null || e.key.startsWith('koelsch-kicker')) {
      progress = loadProgress();
      listeners.forEach((l) => l());
    }
  });
}
