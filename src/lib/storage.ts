import { DAILY_GOALS, initialProgress, type Direction, type Progress, type Stats } from './progress';
import type { CardState } from './srs';
import type { DailyLog } from './streak';

export const STORAGE_KEY = 'koelsch-kicker-progress-v1';
export const MAX_IMPORT_BYTES = 2_000_000;

const ID_RE = /^[a-z0-9-]{1,100}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown, fallback: number, min = 0, max = Number.MAX_SAFE_INTEGER): number =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
const date = (v: unknown): string | undefined => (typeof v === 'string' && DATE_RE.test(v) ? v : undefined);

/** Map over a record, keeping only keys that match `keyRe` and values that `fn` accepts. */
function record<T>(v: unknown, keyRe: RegExp, fn: (value: unknown) => T | undefined): Record<string, T> {
  const out: Record<string, T> = {};
  if (!isObj(v)) return out;
  for (const [k, raw] of Object.entries(v)) {
    if (!keyRe.test(k)) continue;
    const val = fn(raw);
    if (val !== undefined) out[k] = val;
  }
  return out;
}

function card(v: unknown): CardState | undefined {
  if (!isObj(v)) return undefined;
  const due = date(v.due);
  if (!due) return undefined;
  return {
    ease: num(v.ease, 2.5, 1.3, 10),
    interval: Math.round(num(v.interval, 0, 0, 36500)),
    reps: Math.round(num(v.reps, 0)),
    lapses: Math.round(num(v.lapses, 0)),
    due,
    lastReviewed: date(v.lastReviewed) ?? due,
  };
}

/**
 * Rebuilds a Progress object from untrusted data (localStorage or an imported file),
 * keeping only known, well-typed fields. Returns null if it isn't recognisable progress.
 */
export function normalizeProgress(raw: unknown): Progress | null {
  if (!isObj(raw) || raw.version !== 1) return null;
  const base = initialProgress();
  const stats = isObj(raw.stats) ? raw.stats : {};
  const settings = isObj(raw.settings) ? raw.settings : {};
  const newToday = isObj(raw.newToday) ? raw.newToday : {};
  const direction: Direction = settings.direction === 'de-en' || settings.direction === 'en-de' ? settings.direction : 'mixed';

  return {
    version: 1,
    xp: Math.round(num(raw.xp, 0)),
    daily: record<DailyLog[string]>(raw.daily, DATE_RE, (d) =>
      isObj(d) ? { xp: Math.round(num(d.xp, 0)), met: d.met === true } : undefined,
    ),
    cards: record(raw.cards, ID_RE, card),
    newToday: { date: date(newToday.date) ?? '', count: Math.round(num(newToday.count, 0)) },
    stats: Object.fromEntries(
      Object.entries(base.stats).map(([k, def]) => [k, Math.round(num(stats[k], def))]),
    ) as unknown as Stats,
    achievements: record(raw.achievements, ID_RE, date),
    quizBest: record(raw.quizBest, ID_RE, (v) => (typeof v === 'number' ? Math.round(num(v, 0, 0, 100)) : undefined)),
    settings: {
      name: typeof settings.name === 'string' ? settings.name.trim().slice(0, 30) : base.settings.name,
      dailyGoal: DAILY_GOALS.includes(settings.dailyGoal as number) ? (settings.dailyGoal as number) : base.settings.dailyGoal,
      newPerDay: Math.round(num(settings.newPerDay, base.settings.newPerDay, 0, 30)),
      direction,
    },
  };
}

export function loadProgress(storage: Pick<Storage, 'getItem'> = localStorage): Progress {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw) return normalizeProgress(JSON.parse(raw)) ?? initialProgress();
  } catch {
    // Corrupt or inaccessible storage: start fresh rather than crash.
  }
  return initialProgress();
}

export function saveProgress(p: Progress, storage: Pick<Storage, 'setItem'> = localStorage): boolean {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}

export function exportProgress(p: Progress): string {
  return JSON.stringify({ app: 'koelsch-und-kicker', exportedAt: new Date().toISOString(), ...p }, null, 2);
}

export function importProgress(text: string): Progress {
  if (text.length > MAX_IMPORT_BYTES) throw new Error('That file is too large to be a progress backup.');
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('That file isn’t valid JSON.');
  }
  const p = normalizeProgress(parsed);
  if (!p) throw new Error('That file doesn’t look like a Kölsch & Kicker backup.');
  return p;
}
