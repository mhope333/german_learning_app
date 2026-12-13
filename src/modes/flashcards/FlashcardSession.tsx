import { useCallback, useEffect, useState } from 'react';
import { Empty, GermanWord, ProgressBar, SpeakButton } from '../../components/ui';
import { topicById } from '../../data/topics';
import { displayGerman, vocabById } from '../../data/vocab';
import { todayKey } from '../../lib/dates';
import { recordCardReview } from '../../lib/progress';
import { buildFlashcardQueue } from '../../lib/session';
import { review, type Rating } from '../../lib/srs';
import { XP } from '../../lib/xp';
import { href } from '../../router';
import { getProgress, updateProgress, useProgress } from '../../store';
import type { TopicId } from '../../types';

const RATINGS: { rating: Rating; label: string; key: string }[] = [
  { rating: 'again', label: 'Again', key: '1' },
  { rating: 'hard', label: 'Hard', key: '2' },
  { rating: 'good', label: 'Good', key: '3' },
  { rating: 'easy', label: 'Easy', key: '4' },
];

const EXTRA_NEW = 10;
const MAX_AGAIN_REPEATS = 3;

function intervalLabel(days: number) {
  if (days === 0) return 'now';
  if (days < 30) return `${days}d`;
  if (days < 365) return `${Math.round(days / 30)}mo`;
  return `${(days / 365).toFixed(1)}y`;
}

export function FlashcardSession({ topic }: { topic?: TopicId }) {
  const p = useProgress();
  const [queue, setQueue] = useState(() => buildFlashcardQueue(getProgress(), todayKey(), { topic }));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);
  const [reviewed, setReviewed] = useState(0);
  const [againCount, setAgainCount] = useState<Record<string, number>>({});

  const id = queue[index];
  const item = id ? vocabById.get(id) : undefined;
  const card = id ? p.cards[id] : undefined;

  // New cards start German → English (recognition), then follow the direction setting.
  const d = p.settings.direction;
  const reverse = !!id && !!card && (d === 'en-de' || (d === 'mixed' && (index + id.length) % 2 === 1));

  const rate = useCallback(
    (rating: Rating) => {
      if (!id) return;
      updateProgress((prog, today) => recordCardReview(prog, id, rating, today));
      setXpEarned((x) => x + XP.card[rating]);
      setReviewed((r) => r + 1);
      if (rating === 'again' && (againCount[id] ?? 0) < MAX_AGAIN_REPEATS) {
        setAgainCount((a) => ({ ...a, [id]: (a[id] ?? 0) + 1 }));
        setQueue((q) => [...q, id]);
      }
      setFlipped(false);
      setIndex((i) => i + 1);
    },
    [id, againCount],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!item || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).tagName === 'BUTTON') return;
      if (!flipped && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setFlipped(true);
      } else if (flipped) {
        const r = RATINGS.find((x) => x.key === e.key);
        if (r) rate(r.rating);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, flipped, rate]);

  const learnMore = () => {
    setQueue(buildFlashcardQueue(getProgress(), todayKey(), { topic, extraNew: EXTRA_NEW }));
    setIndex(0);
    setFlipped(false);
  };

  const title = topic ? `${topicById(topic)?.emoji} ${topicById(topic)?.name}` : '🃏 All topics';

  if (!item) {
    const finished = reviewed > 0;
    return (
      <div className="stack">
        <a href={href('flashcards')} className="back">
          ← Flashcards
        </a>
        <Empty icon={finished ? '🎉' : '✅'} title={finished ? 'Session complete. Super gemacht!' : 'Nothing due right now'}>
          {finished && (
            <p>
              You reviewed <strong>{reviewed}</strong> cards and earned <strong>+{xpEarned} XP</strong>.
            </p>
          )}
          <p className="muted">Come back tomorrow for your next reviews, or learn some extra words now.</p>
          <div className="row">
            <button className="btn btn-primary" onClick={learnMore}>
              Learn {EXTRA_NEW} more new words
            </button>
            <a className="btn" href={href()}>
              Home
            </a>
          </div>
        </Empty>
      </div>
    );
  }

  const front = reverse ? <span>{item.en}</span> : <GermanWord item={item} />;
  const isNew = !card;

  return (
    <div className="stack">
      <div className="session-head">
        <a href={href('flashcards')} className="back">
          ← {title}
        </a>
        <span className="small muted">+{xpEarned} XP</span>
      </div>
      <ProgressBar value={index / queue.length} label="Session progress" />
      <p className="small muted center">
        {index + 1} / {queue.length} {isNew && <span className="pill pill-new">NEW</span>}
      </p>

      <div
        className={`flashcard ${flipped ? 'flipped' : ''} ${item.gender ? `gender-${item.gender}` : ''}`}
        onClick={() => setFlipped(true)}
        role="button"
        tabIndex={0}
        aria-label={flipped ? 'Card answer' : 'Show answer'}
      >
        <div className="fc-direction small muted">{reverse ? 'English → Deutsch' : 'Deutsch → English'}</div>
        <div className="fc-front">
          {front}
          {!reverse && <SpeakButton text={displayGerman(item)} />}
        </div>
        {flipped ? (
          <div className="fc-back">
            <div className="fc-answer">
              {reverse ? <GermanWord item={item} /> : item.en}
              {reverse && <SpeakButton text={displayGerman(item)} />}
            </div>
            {item.plural && <div className="muted">Plural: die {item.plural}</div>}
            {item.example && (
              <div className="fc-example">
                <em>{item.example.de}</em>
                <SpeakButton text={item.example.de} />
                <div className="small muted">{item.example.en}</div>
              </div>
            )}
            {item.note && <div className="note small">💡 {item.note}</div>}
          </div>
        ) : (
          <div className="fc-hint small muted">Tap or press Space to reveal</div>
        )}
      </div>

      {flipped ? (
        <div className="ratings">
          {RATINGS.map((r) => (
            <button key={r.rating} className={`btn rate-${r.rating}`} onClick={() => rate(r.rating)}>
              {r.label}
              <span className="btn-sub">{intervalLabel(review(card, r.rating, todayKey()).interval)}</span>
            </button>
          ))}
        </div>
      ) : (
        <button className="btn btn-primary btn-big" onClick={() => setFlipped(true)}>
          Show answer
        </button>
      )}
      <p className="small muted center keyhint">Keys: Space = reveal · 1 Again · 2 Hard · 3 Good · 4 Easy</p>
    </div>
  );
}
