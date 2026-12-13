import { GRAMMAR_SETS } from '../data/questions';
import { vocabByTopic } from '../data/vocab';
import type { TopicId } from '../types';
import type { DateKey } from './dates';
import type { Progress } from './progress';
import { isMastered } from './srs';
import { currentStreak, longestStreak } from './streak';
import { levelForXp } from './xp';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  check: (p: Progress, today: DateKey) => boolean;
}

const learnedAll = (p: Progress, topic: TopicId) => vocabByTopic(topic).every((v) => (p.cards[v.id]?.reps ?? 0) > 0);
const bestStreak = (p: Progress, today: DateKey) => Math.max(currentStreak(p.daily, today), longestStreak(p.daily));

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'anstoss', name: 'Anstoß', icon: '🟢', description: 'Review your first flashcard.', check: (p) => p.stats.cardsReviewed >= 1 },
  { id: 'erstes-tor', name: 'Erstes Tor', icon: '⚽', description: 'Finish your first quiz.', check: (p) => p.stats.quizzesCompleted >= 1 },
  { id: 'tagesziel', name: 'Tagesziel', icon: '🎯', description: 'Reach your daily XP goal.', check: (p) => Object.values(p.daily).some((d) => d.met) },
  { id: 'hattrick', name: 'Hattrick', icon: '🎩', description: 'Reach your daily goal 3 days in a row.', check: (p, t) => bestStreak(p, t) >= 3 },
  { id: 'englische-woche', name: 'Englische Woche', icon: '📅', description: 'A 7-day streak.', check: (p, t) => bestStreak(p, t) >= 7 },
  { id: 'dauerkarte', name: 'Dauerkarte', icon: '🎟️', description: 'A 30-day streak. Season-ticket holder!', check: (p, t) => bestStreak(p, t) >= 30 },
  { id: 'hole-in-one', name: 'Hole in One', icon: '⛳', description: 'Score 100% in a quiz.', check: (p) => p.stats.perfectQuizzes >= 1 },
  { id: 'quizmaster', name: 'Quizmaster', icon: '🧠', description: 'Finish 10 quizzes.', check: (p) => p.stats.quizzesCompleted >= 10 },
  {
    id: 'grammatik-guru',
    name: 'Grammatik-Guru',
    icon: '🎓',
    description: 'Score 100% in every grammar quiz.',
    check: (p) => GRAMMAR_SETS.every((g) => p.quizBest[`grammar-${g.id}`] === 100),
  },
  { id: 'ass', name: 'Ass', icon: '🎾', description: 'Get a 15-answer combo in the der/die/das blitz.', check: (p) => p.stats.blitzBestCombo >= 15 },
  { id: 'blitzschnell', name: 'Blitzschnell', icon: '⚡', description: 'Score 250+ points in one blitz.', check: (p) => p.stats.blitzBest >= 250 },
  { id: 'der-meister', name: 'Der Meister', icon: '🏆', description: 'Get 100 genders right.', check: (p) => p.stats.genderCorrect >= 100 },
  { id: 'fleissig', name: 'Fleißig', icon: '🐝', description: 'Review 100 flashcards.', check: (p) => p.stats.cardsReviewed >= 100 },
  { id: 'buecherwurm', name: 'Bücherwurm', icon: '📚', description: 'Review 500 flashcards.', check: (p) => p.stats.cardsReviewed >= 500 },
  {
    id: 'stammspieler',
    name: 'Stammspieler',
    icon: '💪',
    description: 'Master 50 words (21+ day interval).',
    check: (p) => Object.values(p.cards).filter(isMastered).length >= 50,
  },
  { id: 'familienfest', name: 'Familienfest', icon: '👨‍👩‍👧', description: 'Learn every word in the Family deck.', check: (p) => learnedAll(p, 'family') },
  { id: 'kolsche-jung', name: 'Kölsche Jung', icon: '⛪', description: 'Learn every word in the Köln & Kölsch deck.', check: (p) => learnedAll(p, 'koeln') },
  { id: 'aufsteiger', name: 'Aufsteiger', icon: '📈', description: 'Reach level 5.', check: (p) => levelForXp(p.xp) >= 5 },
  { id: 'bundesliga-reif', name: 'Bundesliga-reif', icon: '🏟️', description: 'Reach level 10.', check: (p) => levelForXp(p.xp) >= 10 },
];

export const achievementById = (id: string) => ACHIEVEMENTS.find((a) => a.id === id);
