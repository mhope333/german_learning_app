import { ProgressBar } from '../components/ui';
import { TOPICS } from '../data/topics';
import { VOCAB, vocabByTopic } from '../data/vocab';
import { ACHIEVEMENTS } from '../lib/achievements';
import { addDays, todayKey, type DateKey } from '../lib/dates';
import { isMastered } from '../lib/srs';
import { currentStreak, longestStreak } from '../lib/streak';
import { levelProgress, levelTitle } from '../lib/xp';
import { useProgress } from '../store';

const WEEKS = 12;

function calendarDays(today: DateKey): DateKey[] {
  const d = new Date();
  const mondayOffset = (d.getDay() + 6) % 7;
  const start = addDays(today, -mondayOffset - (WEEKS - 1) * 7);
  const days: DateKey[] = [];
  for (let k = start; k <= today; k = addDays(k, 1)) days.push(k);
  return days;
}

export function ProgressPage() {
  const p = useProgress();
  const today = todayKey();
  const lvl = levelProgress(p.xp);
  const mastered = Object.values(p.cards).filter(isMastered).length;
  const seen = Object.keys(p.cards).length;
  const accuracy = p.stats.questionsAnswered ? Math.round((p.stats.questionsCorrect / p.stats.questionsAnswered) * 100) : 0;
  const genderAcc = p.stats.genderAnswered ? Math.round((p.stats.genderCorrect / p.stats.genderAnswered) * 100) : 0;
  const unlockedCount = Object.keys(p.achievements).length;

  const stats: [string, string | number][] = [
    ['Total XP', p.xp],
    ['Level', `${lvl.level} · ${levelTitle(lvl.level)}`],
    ['Current streak', `🔥 ${currentStreak(p.daily, today)}`],
    ['Longest streak', longestStreak(p.daily)],
    ['Words seen', `${seen} / ${VOCAB.length}`],
    ['Words mastered', mastered],
    ['Cards reviewed', p.stats.cardsReviewed],
    ['Quizzes', p.stats.quizzesCompleted],
    ['Quiz accuracy', `${accuracy}%`],
    ['Gender accuracy', `${genderAcc}%`],
    ['Blitz best', p.stats.blitzBest],
    ['Best combo', p.stats.blitzBestCombo],
  ];

  return (
    <div className="stack">
      <h1>🏆 Progress</h1>

      <section className="card">
        <h2>Last {WEEKS} weeks</h2>
        <div className="heatmap" role="img" aria-label="Daily activity calendar">
          {calendarDays(today).map((d) => {
            const day = p.daily[d];
            const lvlClass = !day ? '' : day.met ? 'h3' : day.xp >= p.settings.dailyGoal / 2 ? 'h2' : 'h1';
            return <span key={d} className={`hm ${lvlClass} ${d === today ? 'today' : ''}`} title={`${d}: ${day?.xp ?? 0} XP${day?.met ? ' ✓ goal' : ''}`} />;
          })}
        </div>
        <p className="small muted">Darkest squares = daily goal reached.</p>
      </section>

      <section className="stats-grid">
        {stats.map(([label, value]) => (
          <div key={label} className="stat card">
            <span className="stat-value">{value}</span>
            <span className="small muted">{label}</span>
          </div>
        ))}
      </section>

      <section className="card">
        <h2>
          Achievements <span className="muted small">({unlockedCount}/{ACHIEVEMENTS.length})</span>
        </h2>
        <ul className="achievements">
          {ACHIEVEMENTS.map((a) => {
            const date = p.achievements[a.id];
            return (
              <li key={a.id} className={`achievement ${date ? 'unlocked' : 'locked'}`} title={date ? `Unlocked ${date}` : 'Locked'}>
                <span className="ach-icon">{date ? a.icon : '🔒'}</span>
                <span className="ach-name">{a.name}</span>
                <span className="small muted">{a.description}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card">
        <h2>Topic mastery</h2>
        <ul className="topic-list">
          {TOPICS.map((t) => {
            const items = vocabByTopic(t.id);
            const m = items.filter((v) => isMastered(p.cards[v.id])).length;
            const s = items.filter((v) => p.cards[v.id]).length;
            return (
              <li key={t.id} className="topic-row">
                <span className="topic-emoji">{t.emoji}</span>
                <span className="topic-main">
                  <span>{t.name}</span>
                  <ProgressBar value={m / items.length} label={`${t.name} mastered`} />
                </span>
                <span className="small muted">
                  ⭐{m} · ✓{s} / {items.length}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
