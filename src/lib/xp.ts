import type { Rating } from './srs';

export const XP = {
  card: { again: 1, hard: 3, good: 5, easy: 5 } satisfies Record<Rating, number>,
  quizCorrect: 10,
  quizFinished: 20,
  quizPerfect: 50,
  blitzCorrect: 5,
  sceneGreat: 10,
  sceneOk: 5,
  sceneFinished: 20,
  scenePerfect: 50,
};

/** Combo multiplier for the gender blitz: x1, then +1 for every 5 in a row, max x4. */
export function comboMultiplier(combo: number): number {
  return Math.min(4, 1 + Math.floor(combo / 5));
}

/** Total XP required to reach `level` (level 1 starts at 0 XP). */
export function xpForLevel(level: number): number {
  return 50 * level * (level - 1);
}

export function levelForXp(xp: number): number {
  let level = 1;
  while (xpForLevel(level + 1) <= xp) level++;
  return level;
}

export function levelProgress(xp: number) {
  const level = levelForXp(xp);
  const start = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return { level, current: xp - start, needed: next - start, pct: (xp - start) / (next - start) };
}

const TITLES = [
  'Neuling',
  'Anfänger',
  'Lehrling',
  'Amateur',
  'Aufsteiger',
  'Stammspieler',
  'Kapitän',
  'Profi',
  'Nationalspieler',
  'Weltmeister',
];

export function levelTitle(level: number): string {
  return TITLES[Math.min(level, TITLES.length) - 1];
}
