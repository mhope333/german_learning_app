import { addDays, type DateKey } from './dates';

export type Rating = 'again' | 'hard' | 'good' | 'easy';

export interface CardState {
  ease: number;
  /** Days until the next review. 0 means "still learning, show again today". */
  interval: number;
  reps: number;
  lapses: number;
  due: DateKey;
  lastReviewed: DateKey;
}

export const MIN_EASE = 1.3;
export const MASTERED_INTERVAL = 21;

/** Simplified SM-2 scheduling with day granularity. */
export function review(card: CardState | undefined, rating: Rating, today: DateKey): CardState {
  const prev: CardState = card ?? {
    ease: 2.5,
    interval: 0,
    reps: 0,
    lapses: 0,
    due: today,
    lastReviewed: today,
  };

  if (rating === 'again') {
    return {
      ease: Math.max(MIN_EASE, prev.ease - 0.2),
      interval: 0,
      reps: 0,
      lapses: prev.reps > 0 ? prev.lapses + 1 : prev.lapses,
      due: today,
      lastReviewed: today,
    };
  }

  let ease = prev.ease;
  let interval: number;
  if (rating === 'hard') {
    ease = Math.max(MIN_EASE, ease - 0.15);
    interval = prev.reps === 0 ? 1 : Math.max(prev.interval + 1, Math.round(prev.interval * 1.2));
  } else if (rating === 'good') {
    interval =
      prev.reps === 0 ? 1 : prev.reps === 1 ? 3 : Math.max(prev.interval + 1, Math.round(prev.interval * ease));
  } else {
    ease = ease + 0.15;
    interval =
      prev.reps === 0
        ? 3
        : prev.reps === 1
          ? 6
          : Math.max(prev.interval + 2, Math.round(prev.interval * ease * 1.3));
  }

  return {
    ease,
    interval,
    reps: prev.reps + 1,
    lapses: prev.lapses,
    due: addDays(today, interval),
    lastReviewed: today,
  };
}

export function isDue(card: CardState | undefined, today: DateKey): boolean {
  return !!card && card.due <= today;
}

export function isMastered(card: CardState | undefined): boolean {
  return !!card && card.interval >= MASTERED_INTERVAL;
}
