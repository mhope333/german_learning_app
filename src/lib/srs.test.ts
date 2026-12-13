import { describe, expect, it } from 'vitest';
import { isDue, isMastered, review, MIN_EASE, type CardState } from './srs';

const today = '2026-03-10';

describe('review', () => {
  it('schedules a new card 1 / 1 / 3 days out for hard / good / easy', () => {
    expect(review(undefined, 'hard', today)).toMatchObject({ interval: 1, reps: 1, due: '2026-03-11' });
    expect(review(undefined, 'good', today)).toMatchObject({ interval: 1, reps: 1, due: '2026-03-11' });
    expect(review(undefined, 'easy', today)).toMatchObject({ interval: 3, reps: 1, due: '2026-03-13' });
  });

  it('keeps a failed card due today and counts a lapse only for previously-learned cards', () => {
    const fresh = review(undefined, 'again', today);
    expect(fresh).toMatchObject({ interval: 0, reps: 0, lapses: 0, due: today });
    const learned = review(review(undefined, 'good', today), 'again', '2026-03-11');
    expect(learned).toMatchObject({ interval: 0, reps: 0, lapses: 1, due: '2026-03-11' });
  });

  it('grows intervals with repeated "good" reviews', () => {
    let card: CardState | undefined;
    let day = today;
    const intervals: number[] = [];
    for (let i = 0; i < 5; i++) {
      card = review(card, 'good', day);
      intervals.push(card.interval);
      day = card.due;
    }
    expect(intervals.slice(0, 2)).toEqual([1, 3]);
    for (let i = 1; i < intervals.length; i++) expect(intervals[i]).toBeGreaterThan(intervals[i - 1]);
  });

  it('never drops ease below the minimum', () => {
    let card: CardState | undefined;
    for (let i = 0; i < 20; i++) card = review(card, 'again', today);
    expect(card!.ease).toBe(MIN_EASE);
  });
});

describe('isDue / isMastered', () => {
  it('treats cards due today or earlier as due, unseen cards as not due', () => {
    const card = review(undefined, 'good', today);
    expect(isDue(card, today)).toBe(false);
    expect(isDue(card, card.due)).toBe(true);
    expect(isDue(card, '2026-04-01')).toBe(true);
    expect(isDue(undefined, today)).toBe(false);
  });

  it('marks cards mastered at a 21+ day interval', () => {
    expect(isMastered({ ease: 2.5, interval: 21, reps: 5, lapses: 0, due: today, lastReviewed: today })).toBe(true);
    expect(isMastered({ ease: 2.5, interval: 20, reps: 5, lapses: 0, due: today, lastReviewed: today })).toBe(false);
  });
});
