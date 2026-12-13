import { describe, expect, it } from 'vitest';
import { buildQuiz, QUIZ_LENGTH, QUIZZES } from './quiz';

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

describe('buildQuiz', () => {
  it.each(QUIZZES.map((q) => q.id))('%s builds valid questions', (id) => {
    for (let s = 1; s <= 20; s++) {
      const qs = buildQuiz(id, seeded(s));
      expect(qs).toHaveLength(QUIZ_LENGTH);
      expect(new Set(qs.map((q) => q.id)).size).toBe(qs.length);
      for (const q of qs) {
        expect(q.options).toContain(q.answer);
        expect(new Set(q.options).size).toBe(q.options.length);
        expect(q.options.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('throws for an unknown quiz', () => {
    expect(() => buildQuiz('topic-nope')).toThrow();
  });
});
