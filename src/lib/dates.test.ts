import { describe, expect, it } from 'vitest';
import { addDays, toDateKey } from './dates';

describe('dates', () => {
  it('formats local dates as zero-padded YYYY-MM-DD', () => {
    expect(toDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(toDateKey(new Date(2026, 11, 31))).toBe('2026-12-31');
  });

  it('adds and subtracts days across month, year and leap boundaries', () => {
    expect(addDays('2026-01-31', 1)).toBe('2026-02-01');
    expect(addDays('2026-01-01', -1)).toBe('2025-12-31');
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
    expect(addDays('2026-02-28', 1)).toBe('2026-03-01');
    expect(addDays('2026-03-01', 0)).toBe('2026-03-01');
  });

  it('keeps keys in chronological order when compared as strings', () => {
    expect(addDays('2026-09-30', 1) > '2026-09-30').toBe(true);
  });
});
