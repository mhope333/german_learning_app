import { describe, expect, it } from 'vitest';
import { initialProgress, recordCardReview } from './progress';
import { exportProgress, importProgress, loadProgress, MAX_IMPORT_BYTES, normalizeProgress, saveProgress, STORAGE_KEY } from './storage';

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (k: string) => (k in data ? data[k] : null),
    setItem: (k: string, v: string) => {
      data[k] = v;
    },
  };
}

describe('normalizeProgress', () => {
  it('rejects non-objects and wrong versions', () => {
    expect(normalizeProgress(null)).toBeNull();
    expect(normalizeProgress('hi')).toBeNull();
    expect(normalizeProgress([])).toBeNull();
    expect(normalizeProgress({ version: 2 })).toBeNull();
  });

  it('fills in defaults for missing fields', () => {
    expect(normalizeProgress({ version: 1 })).toEqual(initialProgress());
  });

  it('round-trips progress without changing the saved learner name', () => {
    const p = recordCardReview(initialProgress(), 'family-die-mutter', 'good', '2026-01-01');
    p.settings.name = 'Learner';
    expect(normalizeProgress(JSON.parse(JSON.stringify(p)))).toEqual(p);
  });

  it('drops malformed and dangerous keys and clamps numbers', () => {
    const raw = JSON.parse(
      '{"version":1,"xp":-50,"cards":{"__proto__":{"ease":2},"ok-id":{"ease":"x","interval":5,"reps":1,"lapses":0,"due":"2026-01-02","lastReviewed":"2026-01-01"},"bad id!":{}},' +
        '"daily":{"not-a-date":{"xp":5,"met":true},"2026-01-01":{"xp":1e12,"met":"yes"}},' +
        '"settings":{"name":"' + 'x'.repeat(500) + '","dailyGoal":9999,"newPerDay":-3,"direction":"sideways"}}',
    );
    const p = normalizeProgress(raw)!;
    expect(p.xp).toBe(0);
    expect(Object.keys(p.cards)).toEqual(['ok-id']);
    expect(p.cards['ok-id'].ease).toBeGreaterThanOrEqual(1.3);
    expect(Object.keys(p.daily)).toEqual(['2026-01-01']);
    expect(p.daily['2026-01-01'].met).toBe(false);
    expect(p.settings.name.length).toBeLessThanOrEqual(40);
    expect(p.settings.direction).toBe('mixed');
    expect(p.settings.newPerDay).toBe(0);
    expect(({} as Record<string, unknown>).ease).toBeUndefined();
  });
});

describe('load / save / import / export', () => {
  it('saves and loads via storage, falling back to a fresh state on garbage', () => {
    const store = memoryStorage();
    const p = { ...initialProgress(), xp: 123 };
    expect(saveProgress(p, store)).toBe(true);
    expect(loadProgress(store).xp).toBe(123);
    expect(loadProgress(memoryStorage({ [STORAGE_KEY]: '{not json' }))).toEqual(initialProgress());
    expect(loadProgress(memoryStorage())).toEqual(initialProgress());
  });

  it('imports what it exports', () => {
    const p = { ...initialProgress(), xp: 42 };
    expect(importProgress(exportProgress(p))).toEqual(p);
  });

  it('rejects invalid or oversized imports', () => {
    expect(() => importProgress('nope')).toThrow();
    expect(() => importProgress('{"version":99}')).toThrow();
    expect(() => importProgress(' '.repeat(MAX_IMPORT_BYTES + 1))).toThrow();
  });
});

describe('storage contract', () => {
  it('keeps the storage key and schema version so existing learners keep their progress', () => {
    expect(STORAGE_KEY).toBe('koelsch-kicker-progress-v1');
    expect(initialProgress().version).toBe(1);
  });
});
