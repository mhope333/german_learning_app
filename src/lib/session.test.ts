import { describe, expect, it } from 'vitest';
import { VOCAB, vocabByTopic } from '../data/vocab';
import { initialProgress, recordCardReview } from './progress';
import { buildFlashcardQueue, dueIds, MAX_REVIEWS_PER_SESSION, unseenIds } from './session';

const today = '2026-02-01';
const noShuffle = () => 0.999;

describe('buildFlashcardQueue', () => {
  it('offers only new words, capped by the daily limit, for a fresh learner', () => {
    const p = initialProgress();
    const queue = buildFlashcardQueue(p, today, { rng: noShuffle });
    expect(queue).toHaveLength(p.settings.newPerDay);
    expect(new Set(queue).size).toBe(queue.length);
  });

  it('puts due reviews before new words and stops offering new words once the daily limit is used', () => {
    let p = initialProgress();
    const [a, b] = VOCAB.slice(0, 2).map((v) => v.id);
    p = recordCardReview(p, a, 'again', today);
    p = recordCardReview(p, b, 'again', today);
    p = { ...p, settings: { ...p.settings, newPerDay: 2 } };
    expect(buildFlashcardQueue(p, today, { rng: noShuffle }).sort()).toEqual([a, b].sort());
    expect(buildFlashcardQueue(p, today, { rng: noShuffle, extraNew: 3 })).toHaveLength(2 + 3);
  });

  it('does not count cards that are not yet due', () => {
    const id = VOCAB[0].id;
    const p = recordCardReview(initialProgress(), id, 'good', today);
    expect(dueIds(p, today)).toEqual([]);
    expect(dueIds(p, '2026-02-10')).toEqual([id]);
    expect(unseenIds(p)).not.toContain(id);
  });

  it('caps reviews per session and honours the topic filter', () => {
    let p = initialProgress();
    for (const v of VOCAB.slice(0, MAX_REVIEWS_PER_SESSION + 5)) p = recordCardReview(p, v.id, 'again', today);
    p = { ...p, settings: { ...p.settings, newPerDay: 0 } };
    expect(buildFlashcardQueue(p, today, { rng: noShuffle })).toHaveLength(MAX_REVIEWS_PER_SESSION);

    const topic = vocabByTopic('food');
    const onlyTopic = buildFlashcardQueue(initialProgress(), today, { topic: 'food', rng: noShuffle });
    expect(onlyTopic.every((id) => topic.some((v) => v.id === id))).toBe(true);
  });
});
