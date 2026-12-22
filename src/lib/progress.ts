import { ACHIEVEMENTS, type Achievement } from './achievements';
import type { DateKey } from './dates';
import { review, type CardState, type Rating } from './srs';
import { addDailyXp, type DailyLog } from './streak';
import { XP } from './xp';

export type Direction = 'de-en' | 'en-de' | 'mixed';

export interface Settings {
  name: string;
  dailyGoal: number;
  newPerDay: number;
  direction: Direction;
}

export interface Stats {
  cardsReviewed: number;
  quizzesCompleted: number;
  perfectQuizzes: number;
  questionsAnswered: number;
  questionsCorrect: number;
  genderAnswered: number;
  genderCorrect: number;
  blitzGames: number;
  blitzBest: number;
  blitzBestCombo: number;
}

export interface Progress {
  version: 1;
  xp: number;
  daily: DailyLog;
  cards: Record<string, CardState>;
  newToday: { date: DateKey; count: number };
  stats: Stats;
  achievements: Record<string, DateKey>;
  quizBest: Record<string, number>;
  settings: Settings;
}

export const DAILY_GOALS = [30, 50, 100, 150];

export function initialProgress(): Progress {
  return {
    version: 1,
    xp: 0,
    daily: {},
    cards: {},
    newToday: { date: '', count: 0 },
    stats: {
      cardsReviewed: 0,
      quizzesCompleted: 0,
      perfectQuizzes: 0,
      questionsAnswered: 0,
      questionsCorrect: 0,
      genderAnswered: 0,
      genderCorrect: 0,
      blitzGames: 0,
      blitzBest: 0,
      blitzBestCombo: 0,
    },
    achievements: {},
    quizBest: {},
    settings: { name: '', dailyGoal: 50, newPerDay: 10, direction: 'mixed' },
  };
}

export function gainXp(p: Progress, amount: number, today: DateKey): Progress {
  if (amount <= 0) return p;
  return { ...p, xp: p.xp + amount, daily: addDailyXp(p.daily, today, amount, p.settings.dailyGoal) };
}

export function newCardsLeftToday(p: Progress, today: DateKey): number {
  const used = p.newToday.date === today ? p.newToday.count : 0;
  return Math.max(0, p.settings.newPerDay - used);
}

export function recordCardReview(p: Progress, id: string, rating: Rating, today: DateKey): Progress {
  const existing = p.cards[id];
  const isNew = !existing;
  const next: Progress = {
    ...p,
    cards: { ...p.cards, [id]: review(existing, rating, today) },
    newToday: isNew
      ? { date: today, count: (p.newToday.date === today ? p.newToday.count : 0) + 1 }
      : p.newToday,
    stats: { ...p.stats, cardsReviewed: p.stats.cardsReviewed + 1 },
  };
  return gainXp(next, XP.card[rating], today);
}

export function quizXp(correct: number, total: number): number {
  return correct * XP.quizCorrect + XP.quizFinished + (correct === total ? XP.quizPerfect : 0);
}

export function recordQuiz(p: Progress, quizId: string, correct: number, total: number, genderAnswered: number, genderCorrect: number, today: DateKey): Progress {
  const pct = Math.round((correct / total) * 100);
  const perfect = correct === total;
  const next: Progress = {
    ...p,
    quizBest: { ...p.quizBest, [quizId]: Math.max(p.quizBest[quizId] ?? 0, pct) },
    stats: {
      ...p.stats,
      quizzesCompleted: p.stats.quizzesCompleted + 1,
      perfectQuizzes: p.stats.perfectQuizzes + (perfect ? 1 : 0),
      questionsAnswered: p.stats.questionsAnswered + total,
      questionsCorrect: p.stats.questionsCorrect + correct,
      genderAnswered: p.stats.genderAnswered + genderAnswered,
      genderCorrect: p.stats.genderCorrect + genderCorrect,
    },
  };
  return gainXp(next, quizXp(correct, total), today);
}

export interface SceneResult {
  great: number;
  ok: number;
  turns: number;
}

/** Role-play points: great = 2, ok = 1, awkward = 0. */
export const scenePercent = (r: SceneResult) => Math.round(((r.great * 2 + r.ok) / (r.turns * 2)) * 100);

export const sceneXp = (r: SceneResult) => r.great * XP.sceneGreat + r.ok * XP.sceneOk + XP.sceneFinished + (r.great === r.turns ? XP.scenePerfect : 0);

/** Scenes keep their own best score and XP, and don't count as quizzes for achievements. */
export function recordScene(p: Progress, sceneId: string, r: SceneResult, today: DateKey): Progress {
  const key = `scene-${sceneId}`;
  const next: Progress = { ...p, quizBest: { ...p.quizBest, [key]: Math.max(p.quizBest[key] ?? 0, scenePercent(r)) } };
  return gainXp(next, sceneXp(r), today);
}

export interface BlitzResult {
  score: number;
  correct: number;
  answered: number;
  bestCombo: number;
}

export function recordBlitz(p: Progress, r: BlitzResult, today: DateKey): Progress {
  const next: Progress = {
    ...p,
    stats: {
      ...p.stats,
      blitzGames: p.stats.blitzGames + 1,
      blitzBest: Math.max(p.stats.blitzBest, r.score),
      blitzBestCombo: Math.max(p.stats.blitzBestCombo, r.bestCombo),
      genderAnswered: p.stats.genderAnswered + r.answered,
      genderCorrect: p.stats.genderCorrect + r.correct,
    },
  };
  return gainXp(next, r.score, today);
}

export function unlockAchievements(p: Progress, today: DateKey): { progress: Progress; unlocked: Achievement[] } {
  const unlocked = ACHIEVEMENTS.filter((a) => !p.achievements[a.id] && a.check(p, today));
  if (unlocked.length === 0) return { progress: p, unlocked };
  const achievements = { ...p.achievements };
  for (const a of unlocked) achievements[a.id] = today;
  return { progress: { ...p, achievements }, unlocked };
}
