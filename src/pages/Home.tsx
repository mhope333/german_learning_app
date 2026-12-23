import { Ring, ProgressBar } from '../components/ui';
import { TOPICS } from '../data/topics';
import { GRAMMAR_SETS } from '../data/grammar';
import { SCENES } from '../data/roleplay';
import { VOCAB } from '../data/vocab';
import { todayKey } from '../lib/dates';
import { newCardsLeftToday } from '../lib/progress';
import { dueIds, unseenIds } from '../lib/session';
import { currentStreak } from '../lib/streak';
import { levelProgress, levelTitle } from '../lib/xp';
import { href } from '../router';
import { useProgress } from '../store';

function greeting() {
  const h = new Date().getHours();
  if (h < 11) return 'Guten Morgen';
  if (h < 18) return 'Guten Tag';
  return 'Guten Abend';
}

const TIPS = [
  'Nouns formed with the suffixes -ung, -heit, -keit or -schaft are feminine.',
  '“Ich bin satt” = I’m full after eating. The colloquial “Ich bin voll” can also mean drunk.',
  'Wait for the in-laws to offer “du”. Until then, use “Sie”.',
  '“halb drei” is 2:30, not 3:30.',
  '“Kölsch” on a menu means Cologne’s local beer.',
  'Put your Bierdeckel on your glass when you do not want another Kölsch.',
  'Compound nouns take the gender of the last word: das Fußballspiel.',
  'In a declarative main clause, the conjugated verb comes second: “Morgen spiele ich Golf.”',
  '“Ich verstehe nur Bahnhof” = It’s all Greek to me.',
  '“Bisher ist alles gut gegangen” = Everything has gone well so far.',
];

export function Home() {
  const p = useProgress();
  const today = todayKey();
  const lvl = levelProgress(p.xp);
  const todayXp = p.daily[today]?.xp ?? 0;
  const goal = p.settings.dailyGoal;
  const streak = currentStreak(p.daily, today);
  const due = dueIds(p, today).length;
  const newLeft = Math.min(newCardsLeftToday(p, today), unseenIds(p).length);
  const learned = Object.keys(p.cards).length;
  const tip = TIPS[Number(today.slice(8, 10)) % TIPS.length];

  return (
    <div className="stack">
      <section className="card hero">
        <div>
          <h1>
            {greeting()}
            {p.settings.name ? `, ${p.settings.name}` : ''}! 👋
          </h1>
          <p className="muted">
            Level {lvl.level} · <strong>{levelTitle(lvl.level)}</strong>
          </p>
          <ProgressBar value={lvl.pct} label="Level progress" />
          <p className="small muted">
            {lvl.current} / {lvl.needed} XP to level {lvl.level + 1}
          </p>
          <p className="streak-line">
            🔥 <strong>{streak}</strong> day streak {streak === 0 && <span className="muted">(hit your goal to start one!)</span>}
          </p>
        </div>
        <Ring value={todayXp / goal}>
          <strong>{todayXp}</strong>
          <span className="small muted">/ {goal} XP</span>
          {todayXp >= goal && <span className="small">✅ Ziel!</span>}
        </Ring>
      </section>

      <section className="grid-actions">
        <a className="action action-cards" href={href('flashcards')}>
          <span className="action-icon">🃏</span>
          <span className="action-title">Flashcards</span>
          <span className="action-sub">
            {due > 0 ? `${due} due` : 'Nothing due'}
            {newLeft > 0 && ` · ${newLeft} new`}
          </span>
        </a>
        <a className="action action-quiz" href={href('quiz')}>
          <span className="action-icon">❓</span>
          <span className="action-title">Quiz</span>
          <span className="action-sub">10 questions</span>
        </a>
        <a className="action action-blitz" href={href('blitz')}>
          <span className="action-icon">⚡</span>
          <span className="action-title">Der/Die/Das Blitz</span>
          <span className="action-sub">Best: {p.stats.blitzBest}</span>
        </a>
        <a className="action action-words" href={href('words')}>
          <span className="action-icon">📖</span>
          <span className="action-title">Word lists</span>
          <span className="action-sub">
            {learned} / {VOCAB.length} seen
          </span>
        </a>
        <a className="action action-fill" href={href('fill')}>
          <span className="action-icon">✍️</span>
          <span className="action-title">Fill in the blank</span>
          <span className="action-sub">Type the missing word</span>
        </a>
        <a className="action action-roleplay" href={href('roleplay')}>
          <span className="action-icon">🎭</span>
          <span className="action-title">Role-play</span>
          <span className="action-sub">{SCENES.length} scenes</span>
        </a>
        <a className="action action-grammar" href={href('grammar')}>
          <span className="action-icon">📚</span>
          <span className="action-title">Grammar guides &amp; practice</span>
          <span className="action-sub">{GRAMMAR_SETS.length} topics · rules on tap, no pressure</span>
        </a>
      </section>

      <section className="card tip">
        <strong>💡 Tipp des Tages</strong>
        <p>{tip}</p>
      </section>

      <section className="card">
        <h2>Topics</h2>
        <ul className="topic-list">
          {TOPICS.map((t) => {
            const items = VOCAB.filter((v) => v.topic === t.id);
            const seen = items.filter((v) => p.cards[v.id]).length;
            return (
              <li key={t.id}>
                <a href={href('flashcards', t.id)} className="topic-row">
                  <span className="topic-emoji">{t.emoji}</span>
                  <span className="topic-main">
                    <span>{t.name}</span>
                    <ProgressBar value={seen / items.length} label={`${t.name} progress`} />
                  </span>
                  <span className="small muted">
                    {seen}/{items.length}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
