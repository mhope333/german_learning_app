import { describe, expect, it } from 'vitest';
import { pick, shuffle } from './random';

const seeded = (values: number[]) => {
  let i = 0;
  return () => values[i++ % values.length];
};

describe('shuffle', () => {
  it('returns a permutation and does not mutate the input', () => {
    const input = [1, 2, 3, 4, 5, 6];
    const out = shuffle(input, seeded([0.9, 0.1, 0.5, 0.3, 0.7]));
    expect(out).not.toBe(input);
    expect([...out].sort()).toEqual(input);
    expect(input).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('is deterministic for a given rng', () => {
    expect(shuffle([1, 2, 3, 4], seeded([0, 0, 0]))).toEqual(shuffle([1, 2, 3, 4], seeded([0, 0, 0])));
  });
});

describe('pick', () => {
  it('maps the rng range onto the items, including the last one', () => {
    expect(pick(['a', 'b', 'c'], () => 0)).toBe('a');
    expect(pick(['a', 'b', 'c'], () => 0.99)).toBe('c');
  });
});
