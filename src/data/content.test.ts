import { describe, expect, it } from 'vitest';
import { TOPICS } from './topics';
import { GENDER_NOUNS, VOCAB } from './vocab';
import { GRAMMAR_SETS, ruleById } from './grammar';
import { SCENARIOS } from './questions';
import { FILL_SETS } from './fill';
import { SCENES } from './roleplay';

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

describe('grammar rules', () => {
  it('has unique rule ids and at least one rule per set', () => {
    const ids = GRAMMAR_SETS.flatMap((s) => s.rules.map((r) => r.id));
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
    for (const s of GRAMMAR_SETS) expect(s.rules.length, s.id).toBeGreaterThan(0);
  });

  it('links every grammar question to a rule from its own set', () => {
    for (const s of GRAMMAR_SETS)
      for (const q of s.questions) expect(ruleById(q.rule)?.set.id, q.id).toBe(s.id);
  });

  it('practises every rule with at least one question', () => {
    for (const s of GRAMMAR_SETS)
      for (const r of s.rules) expect(s.questions.some((q) => q.rule === r.id), r.id).toBe(true);
  });

  it('gives every rule some content', () => {
    for (const s of GRAMMAR_SETS) for (const r of s.rules) expect(r.blocks.length, r.id).toBeGreaterThan(0);
  });
});

describe('fill-in-the-blank', () => {
  const all = FILL_SETS.flatMap((s) => s.questions);

  it('has unique set and question ids', () => {
    const ids = all.map((q) => q.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
    const sets = FILL_SETS.map((s) => s.id);
    expect(sets.filter((id, i) => sets.indexOf(id) !== i)).toEqual([]);
  });

  it('gives every question one blank, a hint and an answer', () => {
    for (const q of all) {
      expect(q.sentence.split('___').length, q.id).toBe(2);
      expect(q.hint.trim(), q.id).not.toBe('');
      expect(q.answers.length, q.id).toBeGreaterThan(0);
      for (const a of q.answers) expect(a.trim(), q.id).not.toBe('');
    }
  });

  it('has a full round of questions per set', () => {
    for (const s of FILL_SETS) expect(s.questions.length, s.id).toBeGreaterThanOrEqual(10);
  });

  it('links grammar questions to a rule from their own set', () => {
    for (const s of FILL_SETS.filter((s) => s.kind === 'grammar'))
      for (const q of s.questions) expect(ruleById(q.rule)?.set.id, q.id).toBe(s.id);
  });

  it('uses only ids that fit saved progress keys', () => {
    for (const s of FILL_SETS) expect(`fill-${s.id}`).toMatch(/^[a-z0-9-]{1,100}$/);
  });
});

describe('role-play scenes', () => {
  it('has unique scene ids that fit saved progress keys', () => {
    const ids = SCENES.map((s) => s.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
    for (const id of ids) expect(`scene-${id}`).toMatch(/^[a-z0-9-]{1,100}$/);
  });

  it('offers exactly one great, one ok and one awkward reply in every turn', () => {
    for (const scene of SCENES) {
      expect(scene.turns.length, scene.id).toBeGreaterThanOrEqual(5);
      scene.turns.forEach((t, i) => {
        expect(t.choices.map((c) => c.grade).sort(), `${scene.id} turn ${i + 1}`).toEqual(['awkward', 'great', 'ok']);
        for (const c of t.choices) expect(c.feedback.trim(), `${scene.id} turn ${i + 1}`).not.toBe('');
      });
    }
  });
});
