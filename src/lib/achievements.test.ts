import { describe, expect, it } from 'vitest';
import { GRAMMAR_SETS } from '../data/grammar';
import { ACHIEVEMENTS, achievementById } from './achievements';
import { initialProgress, type Progress } from './progress';

const today = '2026-02-01';

// Unlocked achievements are persisted by id in learners' saved progress, so ids must never change.
const STABLE_IDS = [
  'anstoss',
  'erstes-tor',
  'tagesziel',
  'hattrick',
  'englische-woche',
  'dauerkarte',
  'hole-in-one',
  'quizmaster',
  'grammatik-guru',
  'ass',
  'blitzschnell',
  'der-meister',
  'fleissig',
  'buecherwurm',
  'stammspieler',
  'familienfest',
  'kolsche-jung',
  'aufsteiger',
  'bundesliga-reif',
];

describe('achievement catalogue', () => {
  it('keeps every persisted achievement id', () => {
    expect(ACHIEVEMENTS.map((a) => a.id).sort()).toEqual([...STABLE_IDS].sort());
    expect(achievementById('anstoss')?.name).toBe('Anstoß');
    expect(achievementById('nope')).toBeUndefined();
  });

  it('has complete display text and none unlocked for a fresh learner', () => {
    const fresh = initialProgress();
    for (const a of ACHIEVEMENTS) {
      expect(a.name.trim(), a.id).not.toBe('');
      expect(a.description.trim(), a.id).not.toBe('');
      expect(a.icon, a.id).not.toBe('');
      expect(a.check(fresh, today), a.id).toBe(false);
    }
  });
});

describe('achievement thresholds', () => {
  const withProgress = (patch: (p: Progress) => Progress) => patch(initialProgress());
  const unlocked = (p: Progress, id: string) => achievementById(id)!.check(p, today);

  it('unlocks card-count achievements at exactly 1, 100 and 500 reviews', () => {
    const at = (n: number) => withProgress((p) => ({ ...p, stats: { ...p.stats, cardsReviewed: n } }));
    expect([0, 1].map((n) => unlocked(at(n), 'anstoss'))).toEqual([false, true]);
    expect([99, 100].map((n) => unlocked(at(n), 'fleissig'))).toEqual([false, true]);
    expect([499, 500].map((n) => unlocked(at(n), 'buecherwurm'))).toEqual([false, true]);
  });

  it('unlocks level achievements at levels 5 and 10 (1000 and 4500 XP)', () => {
    const at = (xp: number) => withProgress((p) => ({ ...p, xp }));
    expect([999, 1000].map((xp) => unlocked(at(xp), 'aufsteiger'))).toEqual([false, true]);
    expect([4499, 4500].map((xp) => unlocked(at(xp), 'bundesliga-reif'))).toEqual([false, true]);
  });

  it('unlocks Grammatik-Guru only with 100% in every grammar quiz', () => {
    const quizBest = Object.fromEntries(GRAMMAR_SETS.map((g) => [`grammar-${g.id}`, 100]));
    expect(unlocked(withProgress((p) => ({ ...p, quizBest })), 'grammatik-guru')).toBe(true);
    const missing = { ...quizBest, [`grammar-${GRAMMAR_SETS[0].id}`]: 90 };
    expect(unlocked(withProgress((p) => ({ ...p, quizBest: missing })), 'grammatik-guru')).toBe(false);
  });

  it('unlocks streak achievements from consecutive goal-met days', () => {
    const days = (n: number) =>
      Object.fromEntries(Array.from({ length: n }, (_, i) => [`2026-01-${String(31 - i).padStart(2, '0')}`, { xp: 50, met: true }]));
    const streak = (n: number) => withProgress((p) => ({ ...p, daily: days(n) }));
    expect([2, 3].map((n) => unlocked(streak(n), 'hattrick'))).toEqual([false, true]);
    expect([6, 7].map((n) => unlocked(streak(n), 'englische-woche'))).toEqual([false, true]);
    expect([29, 30].map((n) => unlocked(streak(n), 'dauerkarte'))).toEqual([false, true]);
  });
});
