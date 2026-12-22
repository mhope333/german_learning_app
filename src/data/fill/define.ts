import type { FillQuestion, FillSet, Level } from '../../types';

type Meta = { id: string; name: string; emoji: string; level: Level; description: string };

/**
 * Builds a grammar fill-in set. Each question is `f(rule, sentence, hint, answer, explanation?, translation?)`.
 * `rule` is the key inside the matching grammar set (e.g. "acc" becomes "cases.acc").
 * Question ids (`<id>-<n>`) are numbered in order, so append new questions rather than inserting them.
 * The hint must make the answer unambiguous: name the base word, person, case or tense you want.
 */
export function defineFill(meta: Meta, build: (f: FillBuilder) => FillQuestion[]): FillSet {
  let n = 0;
  const f: FillBuilder = (rule, sentence, hint, answer, explanation, translation) => ({
    id: `${meta.id}-${++n}`,
    sentence,
    hint,
    answers: Array.isArray(answer) ? answer : [answer],
    explanation,
    translation,
    rule: `${meta.id}.${rule}`,
  });
  return { id: meta.id, kind: 'grammar', name: meta.name, emoji: meta.emoji, description: meta.description, level: meta.level, questions: build(f) };
}

export type FillBuilder = (rule: string, sentence: string, hint: string, answer: string | string[], explanation?: string, translation?: string) => FillQuestion;
