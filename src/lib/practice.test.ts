import { describe, expect, it } from 'vitest';
import { GRAMMAR_SETS } from '../data/grammar';
import type { Question } from '../types';
import { MIXED_LENGTH, REQUEUE_GAP, buildPractice, requeue } from './practice';

const q = (id: string): Question => ({ id, prompt: id, options: [id, `${id}?`], answer: id });

describe('buildPractice', () => {
  it('uses every question of a set', () => {
    const set = GRAMMAR_SETS[0];
    expect(buildPractice(set.id).map((x) => x.id).sort()).toEqual(set.questions.map((x) => x.id).sort());
  });

  it('builds a mixed deck from several sets', () => {
    const deck = buildPractice('mixed');
    expect(deck).toHaveLength(MIXED_LENGTH);
    expect(new Set(deck.map((x) => x.rule?.split('.')[0])).size).toBeGreaterThan(1);
  });

  it('rejects unknown sets', () => {
    expect(() => buildPractice('nope')).toThrow();
  });
});

describe('requeue', () => {
  const deck = ['a', 'b', 'c', 'd', 'e', 'f'].map(q);

  it('brings a missed question back after a short gap', () => {
    const out = requeue(deck, 1);
    expect(out.map((x) => x.id)).toEqual(['a', 'b', 'c', 'd', 'e', 'b', 'f']);
    expect(out.indexOf(out[1], 2)).toBe(-1); // a fresh copy, so options are reshuffled
    expect(out.findIndex((x, i) => i > 1 && x.id === 'b')).toBe(1 + REQUEUE_GAP + 1);
  });

  it('appends at the end when the deck is nearly finished', () => {
    expect(requeue(deck, 5).map((x) => x.id)).toEqual(['a', 'b', 'c', 'd', 'e', 'f', 'f']);
  });
});
