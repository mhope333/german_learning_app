import type { GrammarSet, Level, Question, RuleBlock } from '../../types';

export const p = (text: string): RuleBlock => ({ type: 'p', text });
export const tip = (text: string): RuleBlock => ({ type: 'tip', text });
export const trap = (text: string): RuleBlock => ({ type: 'trap', text });
export const table = (head: string[], ...rows: string[][]): RuleBlock => ({ type: 'table', head, rows });
export const ex = (...items: [de: string, en: string][]): RuleBlock => ({ type: 'examples', items });

export const DDD = (answer: 'der' | 'die' | 'das') => ['der', 'die', 'das'].filter((a) => a !== answer);

type Ask<R extends string> = (rule: R, prompt: string, answer: string, wrong: string[], explanation?: string) => Question;

/**
 * Defines a grammar topic. Rule keys are type-checked, so every question points at a rule that exists.
 * Question ids (`<id>-<n>`) are numbered in order, so append new questions rather than inserting them.
 */
export function defineSet<R extends string>(
  meta: { id: string; name: string; emoji: string; level: Level; description: string },
  rules: Record<R, { title: string; blocks: RuleBlock[] }>,
  questions: (q: Ask<R>) => Question[],
): GrammarSet {
  let n = 0;
  const ask: Ask<R> = (rule, prompt, answer, wrong, explanation) => ({
    id: `${meta.id}-${++n}`,
    prompt,
    options: [answer, ...wrong],
    answer,
    rule: `${meta.id}.${rule}`,
    ...(explanation ? { explanation } : {}),
  });
  return {
    ...meta,
    rules: (Object.entries(rules) as [R, { title: string; blocks: RuleBlock[] }][]).map(([key, r]) => ({ id: `${meta.id}.${key}`, ...r })),
    questions: questions(ask),
  };
}
