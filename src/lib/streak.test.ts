import { describe, expect, it } from 'vitest';
import { addDailyXp, currentStreak, longestStreak, type DailyLog } from './streak';

const met = { xp: 60, met: true };

describe('addDailyXp', () => {
  it('marks the day met once the goal is reached and keeps it met', () => {
    let log: DailyLog = {};
    log = addDailyXp(log, '2026-01-01', 30, 50);
    expect(log['2026-01-01']).toEqual({ xp: 30, met: false });
    log = addDailyXp(log, '2026-01-01', 25, 50);
    expect(log['2026-01-01']).toEqual({ xp: 55, met: true });
    // A later, higher goal must not un-meet the day.
    log = addDailyXp(log, '2026-01-01', 1, 500);
    expect(log['2026-01-01'].met).toBe(true);
  });
});

describe('currentStreak', () => {
  const log: DailyLog = { '2026-01-01': met, '2026-01-02': met, '2026-01-03': met };

  it('counts consecutive met days ending today', () => {
    expect(currentStreak(log, '2026-01-03')).toBe(3);
  });

  it('stays alive until the end of today if yesterday was met', () => {
    expect(currentStreak(log, '2026-01-04')).toBe(3);
    expect(currentStreak({ ...log, '2026-01-04': { xp: 10, met: false } }, '2026-01-04')).toBe(3);
  });

  it('resets after a missed day', () => {
    expect(currentStreak(log, '2026-01-05')).toBe(0);
  });

  it('works across month and year boundaries', () => {
    expect(currentStreak({ '2025-12-31': met, '2026-01-01': met }, '2026-01-01')).toBe(2);
  });
});

describe('longestStreak', () => {
  it('finds the longest run of met days, ignoring unmet days', () => {
    const log: DailyLog = {
      '2026-01-01': met,
      '2026-01-02': met,
      '2026-01-04': met,
      '2026-01-05': met,
      '2026-01-06': met,
      '2026-01-07': { xp: 5, met: false },
      '2026-01-08': met,
    };
    expect(longestStreak(log)).toBe(3);
    expect(longestStreak({})).toBe(0);
  });
});
