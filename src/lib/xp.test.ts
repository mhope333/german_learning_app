import { describe, expect, it } from 'vitest';
import { comboMultiplier, levelForXp, levelProgress, xpForLevel } from './xp';

describe('levels', () => {
  it('uses thresholds 0, 100, 300, 600 …', () => {
    expect([1, 2, 3, 4].map(xpForLevel)).toEqual([0, 100, 300, 600]);
    expect(levelForXp(0)).toBe(1);
    expect(levelForXp(99)).toBe(1);
    expect(levelForXp(100)).toBe(2);
    expect(levelForXp(299)).toBe(2);
    expect(levelForXp(300)).toBe(3);
  });

  it('reports progress within the current level', () => {
    expect(levelProgress(150)).toEqual({ level: 2, current: 50, needed: 200, pct: 0.25 });
  });
});

describe('comboMultiplier', () => {
  it('goes up by one every 5 in a row and caps at x4', () => {
    expect([0, 4, 5, 9, 10, 15, 50].map(comboMultiplier)).toEqual([1, 1, 2, 2, 3, 4, 4]);
  });
});
