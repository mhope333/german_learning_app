import { describe, expect, it } from 'vitest';
import { TOPICS } from './topics';
import { GENDER_NOUNS, VOCAB } from './vocab';
import { GRAMMAR_SETS, SCENARIOS } from './questions';

describe('vocabulary', () => {
  it('has unique ids', () => {
    const ids = VOCAB.map((v) => v.id);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(dupes).toEqual([]);
  });

  it('has a decent-sized deck for every topic', () => {
    for (const t of TOPICS) expect(VOCAB.filter((v) => v.topic === t.id).length, t.id).toBeGreaterThanOrEqual(20);
  });

  it('gives every noun a gender and no article in the German text', () => {
    for (const v of VOCAB.filter((v) => v.kind === 'noun')) {
      expect(v.gender, v.id).toBeDefined();
      expect(v.de, v.id).not.toMatch(/^(der|die|das) /i);
    }
  });

  it('has non-empty German and English text', () => {
    for (const v of VOCAB) {
      expect(v.de.trim(), v.id).not.toBe('');
      expect(v.en.trim(), v.id).not.toBe('');
    }
  });

  it('has plenty of der/die/das nouns for the blitz', () => {
    expect(GENDER_NOUNS.length).toBeGreaterThanOrEqual(100);
    expect(GENDER_NOUNS.every((v) => v.gender && v.gender !== 'pl')).toBe(true);
  });
});

describe('questions', () => {
  const all = [...GRAMMAR_SETS.flatMap((s) => s.questions), ...Object.values(SCENARIOS).flat()];

  it('always lists the answer among unique options', () => {
    for (const q of all) {
      expect(q.options, q.id).toContain(q.answer);
      expect(new Set(q.options).size, q.id).toBe(q.options.length);
    }
  });

  it('has unique question ids', () => {
    const ids = all.map((q) => q.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  it('has at least 10 questions per grammar set', () => {
    for (const s of GRAMMAR_SETS) expect(s.questions.length, s.id).toBeGreaterThanOrEqual(10);
  });
});
