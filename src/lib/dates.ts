/** Local-time calendar date in YYYY-MM-DD form. Lexicographic order == chronological order. */
export type DateKey = string;

const pad = (n: number) => String(n).padStart(2, '0');

export function toDateKey(d: Date): DateKey {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayKey(): DateKey {
  return toDateKey(new Date());
}

function parse(key: DateKey): Date {
  const [y, m, d] = key.split('-').map(Number);
  // Midday avoids DST edge cases when adding days.
  return new Date(y, m - 1, d, 12);
}

export function addDays(key: DateKey, days: number): DateKey {
  const d = parse(key);
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}
