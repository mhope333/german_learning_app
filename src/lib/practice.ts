import { GRAMMAR_SETS, grammarSetById } from '../data/grammar';
import type { Question } from '../types';
import { shuffle, type Rng } from './random';
import { withShuffledOptions } from './quiz';

export const MIXED_ID = 'mixed';
export const MIXED_LENGTH = 20;
/** A missed question comes back after this many other questions. */
export const REQUEUE_GAP = 3;

/** Every question in a set (or a mixed bag from all sets), shuffled. Practice has no length limit. */
export function buildPractice(setId: string, rng: Rng = Math.random): Question[] {
  const pool = setId === MIXED_ID ? shuffle(GRAMMAR_SETS.flatMap((s) => s.questions), rng).slice(0, MIXED_LENGTH) : grammarSetById(setId)?.questions;
  if (!pool) throw new Error(`Unknown grammar set ${setId}`);
  return shuffle(pool, rng).map((q) => withShuffledOptions(q, rng));
}

/** Puts a missed question back into the deck a few places after the current one (or at the end). */
export function requeue(deck: Question[], index: number, rng: Rng = Math.random): Question[] {
  const at = Math.min(deck.length, index + 1 + REQUEUE_GAP);
  return [...deck.slice(0, at), withShuffledOptions(deck[index], rng), ...deck.slice(at)];
}
