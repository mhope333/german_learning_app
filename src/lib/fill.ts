import type { FillQuestion, FillSet } from '../types';
import { shuffle, type Rng } from './random';

export const FILL_ROUND_SIZE = 10;

export type FillVerdict = 'correct' | 'close' | 'wrong';

export interface FillResult {
  verdict: FillVerdict;
  /** Set when the answer is right but written differently, e.g. "groesser" for "größer". */
  note?: string;
}

/** Lowercases, expands ä/ö/ü/ß to ae/oe/ue/ss and strips edge punctuation, so "Größer." matches "groesser". */
export function foldGerman(text: string): string {
  return text
    .trim()
    .replace(/^[\s.,;:!?"'„“”‚‘’()-]+|[\s.,;:!?"'„“”‚‘’()-]+$/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss');
}

function tidy(text: string): string {
  return text
    .trim()
    .replace(/^[\s.,;:!?"'„“”‚‘’()-]+|[\s.,;:!?"'„“”‚‘’()-]+$/g, '')
    .replace(/\s+/g, ' ');
}

/** Edit distance, capped: returns max + 1 as soon as it is clear the distance exceeds `max`. */
export function editDistance(a: string, b: string, max = 1): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[b.length];
}

/**
 * Checks a typed answer. Case and umlaut spelling (ae/oe/ue/ss) are forgiven.
 * With `nudge`, an answer that is one letter off is "close" so the learner can fix it.
 * Grammar sets leave `nudge` off because one letter is often the whole point.
 */
export function checkAnswer(input: string, answers: readonly string[], nudge: boolean): FillResult {
  const typed = foldGerman(input);
  if (!typed) return { verdict: 'wrong' };
  const hit = answers.find((a) => foldGerman(a) === typed);
  if (hit) {
    return tidy(input) === hit ? { verdict: 'correct' } : { verdict: 'correct', note: `Written correctly: ${hit}` };
  }
  if (nudge && answers.some((a) => foldGerman(a).length >= 5 && editDistance(foldGerman(a), typed) <= 1)) {
    return { verdict: 'close' };
  }
  return { verdict: 'wrong' };
}

export interface FillRoundQuestion extends FillQuestion {
  /** Allow one retry on a near-miss. */
  nudge: boolean;
}

export function buildFillRound(set: FillSet, rng?: Rng): FillRoundQuestion[] {
  const nudge = set.kind === 'vocab';
  return shuffle(set.questions, rng)
    .slice(0, FILL_ROUND_SIZE)
    .map((q) => ({ ...q, nudge }));
}

/** Splits a sentence at its blank. */
export function splitBlank(sentence: string): [before: string, after: string] {
  const i = sentence.indexOf('___');
  return i < 0 ? [sentence, ''] : [sentence.slice(0, i), sentence.slice(i + 3)];
}

/** Progress key for a set's best score. */
export const fillProgressId = (setId: string) => `fill-${setId}`;
