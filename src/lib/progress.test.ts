import { describe, expect, it } from 'vitest';
import { VOCAB, vocabByTopic } from '../data/vocab';
import {
  gainXp,
  initialProgress,
  newCardsLeftToday,
  quizXp,
  recordBlitz,
  recordCardReview,
  recordQuiz,
  recordScene,
  scenePercent,
  sceneXp,
  unlockAchievements,
} from './progress';

const today = '2026-02-01';

describe('recordCardReview', () => {
  it('awards XP, counts new cards per day and updates the card', () => {
    const id = VOCAB[0].id;
    let p = initialProgress();
    p = recordCardReview(p, id, 'good', today);
    p = recordCardReview(p, id, 'again', today); // not new any more
    expect(p.xp).toBe(6);
    expect(p.daily[today].xp).toBe(6);
    expect(p.newToday).toEqual({ date: today, count: 1 });
    expect(p.stats.cardsReviewed).toBe(2);
    expect(newCardsLeftToday(p, today)).toBe(9);
    expect(newCardsLeftToday(p, '2026-02-02')).toBe(10);
  });
});

describe('recordQuiz', () => {
  it('awards XP with finish and perfect bonuses and keeps the best score', () => {
    expect(quizXp(7, 10)).toBe(90);
    expect(quizXp(10, 10)).toBe(170);
    let p = recordQuiz(initialProgress(), 'grammar-cases', 10, 10, 0, 0, today);
    p = recordQuiz(p, 'grammar-cases', 5, 10, 2, 1, today);
    expect(p.quizBest['grammar-cases']).toBe(100);
    expect(p.stats).toMatchObject({ quizzesCompleted: 2, perfectQuizzes: 1, questionsAnswered: 20, questionsCorrect: 15, genderAnswered: 2, genderCorrect: 1 });
    expect(p.xp).toBe(170 + 70);
  });
});

describe('unlockAchievements', () => {
  it('unlocks each achievement once', () => {
    const p = recordQuiz(initialProgress(), 'topic-food', 10, 10, 0, 0, today);
    const first = unlockAchievements(p, today);
    const ids = first.unlocked.map((a) => a.id);
    expect(ids).toEqual(expect.arrayContaining(['erstes-tor', 'hole-in-one', 'tagesziel']));
    expect(first.progress.achievements['hole-in-one']).toBe(today);
    expect(unlockAchievements(first.progress, today).unlocked).toEqual([]);
  });

  it('unlocks Köln-Kenner only when every Köln word has been learned', () => {
    let p = initialProgress();
    const ids = vocabByTopic('koeln').map((v) => v.id);
    for (const id of ids.slice(1)) p = recordCardReview(p, id, 'good', today);
    expect(unlockAchievements(p, today).unlocked.map((a) => a.id)).not.toContain('kolsche-jung');
    p = recordCardReview(p, ids[0], 'good', today);
    expect(unlockAchievements(p, today).unlocked.map((a) => a.id)).toContain('kolsche-jung');
  });

  it('unlocks blitz achievements from blitz results', () => {
    const p = recordBlitz(initialProgress(), { score: 260, correct: 30, answered: 32, bestCombo: 16 }, today);
    const ids = unlockAchievements(p, today).unlocked.map((a) => a.id);
    expect(ids).toEqual(expect.arrayContaining(['ass', 'blitzschnell']));
    expect(p.xp).toBe(260);
  });
});

describe('recordScene', () => {
  it('awards XP by reply quality, keeps the best score and skips the quiz stats', () => {
    expect(sceneXp({ great: 4, ok: 2, turns: 7 })).toBe(40 + 10 + 20);
    expect(sceneXp({ great: 7, ok: 0, turns: 7 })).toBe(70 + 20 + 50);
    let p = recordScene(initialProgress(), 'parents', { great: 4, ok: 2, turns: 7 }, today);
    expect(p.quizBest['scene-parents']).toBe(71);
    p = recordScene(p, 'parents', { great: 1, ok: 1, turns: 7 }, today);
    expect(p.quizBest['scene-parents']).toBe(71);
    expect(p.stats.quizzesCompleted).toBe(0);
    expect(p.stats.perfectQuizzes).toBe(0);
  });
});

describe('gainXp', () => {
  it('ignores non-positive amounts and marks the day met when the goal is reached', () => {
    const p = initialProgress();
    expect(gainXp(p, 0, today)).toBe(p);
    expect(gainXp(p, -5, today)).toBe(p);
    const met = gainXp(p, p.settings.dailyGoal, today);
    expect(met.xp).toBe(p.settings.dailyGoal);
    expect(met.daily[today]).toEqual({ xp: p.settings.dailyGoal, met: true });
  });
});

describe('recordBlitz', () => {
  it('keeps the best score and combo across games', () => {
    let p = recordBlitz(initialProgress(), { score: 100, correct: 10, answered: 12, bestCombo: 8 }, today);
    p = recordBlitz(p, { score: 40, correct: 4, answered: 6, bestCombo: 2 }, today);
    expect(p.stats).toMatchObject({ blitzGames: 2, blitzBest: 100, blitzBestCombo: 8, genderAnswered: 18, genderCorrect: 14 });
    expect(p.xp).toBe(140);
  });
});

describe('scenePercent', () => {
  it('scores great = 2, ok = 1, awkward = 0', () => {
    expect(scenePercent({ great: 7, ok: 0, turns: 7 })).toBe(100);
    expect(scenePercent({ great: 0, ok: 0, turns: 7 })).toBe(0);
    expect(scenePercent({ great: 2, ok: 2, turns: 4 })).toBe(75);
  });
});
