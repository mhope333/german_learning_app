import { ProgressBar } from '../../components/ui';
import { TOPICS } from '../../data/topics';
import { vocabByTopic } from '../../data/vocab';
import { todayKey } from '../../lib/dates';
import { newCardsLeftToday } from '../../lib/progress';
import { dueIds, unseenIds } from '../../lib/session';
import { isMastered } from '../../lib/srs';
import { href } from '../../router';
import { useProgress } from '../../store';
import { FlashcardSession } from './FlashcardSession';

export function Flashcards({ topic }: { topic?: string }) {
  const p = useProgress();
  const today = todayKey();

  if (topic) {
    const valid = topic === 'all' || TOPICS.some((t) => t.id === topic);
    if (valid) return <FlashcardSession key={topic} topic={topic === 'all' ? undefined : (topic as (typeof TOPICS)[number]['id'])} />;
  }

  const totalDue = dueIds(p, today).length;
  const newLeft = newCardsLeftToday(p, today);

  return (
    <div className="stack">
      <h1>🃏 Flashcards</h1>
      <p className="muted">
        Spaced repetition: each word comes back just before you’d forget it. Rate yourself honestly. That’s what makes it work.
      </p>
      <a className="btn btn-primary btn-big" href={href('flashcards', 'all')}>
        Study everything
        <span className="btn-sub">
          {totalDue} due · {newLeft} new left today
        </span>
      </a>
      <ul className="topic-list card">
        {TOPICS.map((t) => {
          const items = vocabByTopic(t.id);
          const due = dueIds(p, today, t.id).length;
          const unseen = unseenIds(p, t.id).length;
          const mastered = items.filter((v) => isMastered(p.cards[v.id])).length;
          return (
            <li key={t.id}>
              <a className="topic-row" href={href('flashcards', t.id)}>
                <span className="topic-emoji">{t.emoji}</span>
                <span className="topic-main">
                  <span>{t.name}</span>
                  <ProgressBar value={(items.length - unseen) / items.length} label={`${t.name} seen`} />
                  <span className="small muted">
                    {items.length - unseen}/{items.length} seen · {mastered} mastered
                  </span>
                </span>
                {due > 0 && <span className="pill">{due} due</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
