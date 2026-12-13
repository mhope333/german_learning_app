import { vocabById, VOCAB } from '../data/vocab';
import type { TopicId } from '../types';
import type { DateKey } from './dates';
import { newCardsLeftToday, type Progress } from './progress';
import { shuffle, type Rng } from './random';
import { isDue } from './srs';

export const MAX_REVIEWS_PER_SESSION = 30;

export function dueIds(p: Progress, today: DateKey, topic?: TopicId): string[] {
  return Object.keys(p.cards).filter(
    (id) => isDue(p.cards[id], today) && vocabById.has(id) && (!topic || vocabById.get(id)!.topic === topic),
  );
}

export function unseenIds(p: Progress, topic?: TopicId): string[] {
  return VOCAB.filter((v) => !p.cards[v.id] && (!topic || v.topic === topic))
    .sort((a, b) => a.level.localeCompare(b.level))
    .map((v) => v.id);
}

/**
 * Due reviews first (oldest due first, shuffled within a day), then new words up to the daily limit.
 * `extraNew` lets the learner study beyond the daily new-word limit on request.
 */
export function buildFlashcardQueue(p: Progress, today: DateKey, opts: { topic?: TopicId; extraNew?: number; rng?: Rng } = {}): string[] {
  const { topic, extraNew = 0, rng = Math.random } = opts;
  const due = shuffle(dueIds(p, today, topic), rng)
    .sort((a, b) => p.cards[a].due.localeCompare(p.cards[b].due))
    .slice(0, MAX_REVIEWS_PER_SESSION);
  const newCount = extraNew > 0 ? extraNew : newCardsLeftToday(p, today);
  const fresh = unseenIds(p, topic).slice(0, newCount);
  return [...due, ...fresh];
}
