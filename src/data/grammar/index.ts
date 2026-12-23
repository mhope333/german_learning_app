import type { GrammarRule, GrammarSet } from '../../types';
import { adjectives } from './adjectives';
import { articles } from './articles';
import { cases } from './cases';
import { comparatives } from './comparatives';
import { modals } from './modals';
import { perfekt } from './perfekt';
import { plurals } from './plurals';
import { praeteritum } from './praeteritum';
import { present } from './present';
import { pronouns } from './pronouns';
import { reflexive } from './reflexive';
import { separable } from './separable';
import { twoway } from './twoway';
import { wordorder } from './wordorder';

/** In suggested learning order: A1 first, then A2. */
export const GRAMMAR_SETS: GrammarSet[] = [
  articles,
  plurals,
  present,
  separable,
  pronouns,
  cases,
  modals,
  perfekt,
  wordorder,
  twoway,
  praeteritum,
  reflexive,
  adjectives,
  comparatives,
];

export const grammarSetById = (id: string) => GRAMMAR_SETS.find((g) => g.id === id);

const RULES = new Map<string, { rule: GrammarRule; set: GrammarSet }>(GRAMMAR_SETS.flatMap((set) => set.rules.map((rule) => [rule.id, { rule, set }] as const)));

export const ruleById = (id: string | undefined) => (id ? RULES.get(id) : undefined);
