import { addDays, type DateKey } from './dates';

export interface DayLog {
  xp: number;
  /** Set once the daily goal is reached and never unset, so later goal changes don't rewrite history. */
  met: boolean;
}

export type DailyLog = Record<DateKey, DayLog>;

export function addDailyXp(log: DailyLog, today: DateKey, amount: number, goal: number): DailyLog {
  const day = log[today] ?? { xp: 0, met: false };
  const xp = day.xp + amount;
  return { ...log, [today]: { xp, met: day.met || xp >= goal } };
}

/** Consecutive goal-met days ending today, or ending yesterday if today's goal isn't met yet. */
export function currentStreak(log: DailyLog, today: DateKey): number {
  let day = log[today]?.met ? today : addDays(today, -1);
  let streak = 0;
  while (log[day]?.met) {
    streak++;
    day = addDays(day, -1);
  }
  return streak;
}

export function longestStreak(log: DailyLog): number {
  const days = Object.keys(log)
    .filter((d) => log[d].met)
    .sort();
  let best = 0;
  let run = 0;
  let prev: DateKey | undefined;
  for (const d of days) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}
