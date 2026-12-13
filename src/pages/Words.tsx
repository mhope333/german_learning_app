import { GermanWord, SpeakButton } from '../components/ui';
import { TOPICS, topicById } from '../data/topics';
import { displayGerman, vocabByTopic } from '../data/vocab';
import { isMastered } from '../lib/srs';
import { href } from '../router';
import { useProgress } from '../store';
import type { TopicId } from '../types';

export function Words({ topic }: { topic?: string }) {
  const p = useProgress();
  const t = topic ? topicById(topic) : undefined;

  if (!t) {
    return (
      <div className="stack">
        <h1>📖 Word lists</h1>
        <p className="muted">Browse every word and phrase by topic. Tap 🔊 to hear it.</p>
        <ul className="topic-list card">
          {TOPICS.map((x) => (
            <li key={x.id}>
              <a className="topic-row" href={href('words', x.id)}>
                <span className="topic-emoji">{x.emoji}</span>
                <span className="topic-main">{x.name}</span>
                <span className="small muted">{vocabByTopic(x.id).length} words</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const items = vocabByTopic(t.id as TopicId);
  return (
    <div className="stack">
      <a href={href('words')} className="back">
        ← All topics
      </a>
      <h1>
        {t.emoji} {t.name}
      </h1>
      <p className="muted">{t.description}</p>
      <a className="btn btn-primary" href={href('flashcards', t.id)}>
        Study these as flashcards
      </a>
      <ul className="word-list">
        {items.map((v) => {
          const c = p.cards[v.id];
          return (
            <li key={v.id} className="card word-row">
              <div className="word-main">
                <div className="word-de">
                  <GermanWord item={v} />
                  {v.plural && <span className="muted small"> · pl. die {v.plural}</span>}
                  <span className={`badge badge-${v.level}`}>{v.level}</span>
                  {isMastered(c) ? <span title="Mastered"> ⭐</span> : c ? <span title="Seen"> ✓</span> : null}
                </div>
                <div className="word-en">{v.en}</div>
                {v.example && (
                  <div className="small muted">
                    <em>{v.example.de}</em> ({v.example.en})
                  </div>
                )}
                {v.note && <div className="small note">💡 {v.note}</div>}
              </div>
              <SpeakButton text={displayGerman(v)} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
