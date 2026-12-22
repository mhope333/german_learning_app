import { useCallback, useEffect, useRef, useState } from 'react';
import { ProgressBar } from '../../components/ui';
import { ARTICLE, GENDER_NOUNS } from '../../data/vocab';
import { genderHint } from '../../lib/genderHints';
import { recordBlitz } from '../../lib/progress';
import { shuffle } from '../../lib/random';
import { XP, comboMultiplier } from '../../lib/xp';
import { href } from '../../router';
import { getProgress, updateProgress } from '../../store';
import type { VocabItem } from '../../types';

export const BLITZ_SECONDS = 60;
type Art = 'der' | 'die' | 'das';
const ARTS: { art: Art; key: string }[] = [
  { art: 'der', key: '1' },
  { art: 'die', key: '2' },
  { art: 'das', key: '3' },
];

const RULES = [
  ['die', 'suffixes -ung, -heit, -keit, -schaft; many nouns in -ion, -tät, -ei, -ie or -e'],
  ['das', 'diminutives in -chen/-lein; infinitives used as nouns (das Essen); many loanwords in -um/-ment'],
  ['der', 'weekdays, months, seasons; suffixes -ling/-ismus; many male roles in -er (der Spieler)'],
] as const;

type Phase = 'ready' | 'playing' | 'done';

export function Blitz() {
  const [phase, setPhase] = useState<Phase>('ready');
  const [deck, setDeck] = useState<VocabItem[]>([]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [missed, setMissed] = useState<VocabItem[]>([]);
  const [flash, setFlash] = useState<{ ok: boolean; text: string } | null>(null);
  const [timeLeft, setTimeLeft] = useState(BLITZ_SECONDS);
  const [prevBest, setPrevBest] = useState(0);
  const endsAt = useRef(0);
  const recorded = useRef(false);
  // Latest stats for the timer callback, which would otherwise see stale state.
  const live = useRef({ score, correct, answered, bestCombo });
  useEffect(() => {
    live.current = { score, correct, answered, bestCombo };
  });

  const start = () => {
    setDeck(shuffle(GENDER_NOUNS));
    setI(0);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setCorrect(0);
    setAnswered(0);
    setMissed([]);
    setFlash(null);
    setPrevBest(getProgress().stats.blitzBest);
    recorded.current = false;
    endsAt.current = Date.now() + BLITZ_SECONDS * 1000;
    setTimeLeft(BLITZ_SECONDS);
    setPhase('playing');
  };

  const finish = useCallback(() => {
    if (recorded.current) return;
    recorded.current = true;
    setPhase('done');
    const r = live.current;
    updateProgress((prog, today) => recordBlitz(prog, r, today));
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    const t = setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt.current - Date.now()) / 1000));
      setTimeLeft(left);
      if (left === 0) finish();
    }, 200);
    return () => clearInterval(t);
  }, [phase, finish]);

  const item = deck.length ? deck[i % deck.length] : undefined;

  const answer = useCallback(
    (art: Art) => {
      if (phase !== 'playing' || !item || !item.gender) return;
      const right = ARTICLE[item.gender];
      const ok = art === right;
      setAnswered((a) => a + 1);
      if (ok) {
        const mult = comboMultiplier(combo);
        setScore((s) => s + XP.blitzCorrect * mult);
        setCorrect((c) => c + 1);
        setCombo(combo + 1);
        setBestCombo((b) => Math.max(b, combo + 1));
        setFlash({ ok: true, text: `+${XP.blitzCorrect * mult}` });
      } else {
        setCombo(0);
        setMissed((m) => (m.some((x) => x.id === item.id) ? m : [...m, item]));
        setFlash({ ok: false, text: `${right} ${item.de}` });
      }
      setI((n) => n + 1);
    },
    [phase, item, combo],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const a = ARTS.find((x) => x.key === e.key);
      if (a && phase === 'playing') answer(a.art);
      else if (phase !== 'playing' && e.key === 'Enter' && (e.target as HTMLElement).tagName !== 'BUTTON') start();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (phase === 'ready') {
    return (
      <div className="stack">
        <h1>⚡ Der/Die/Das Blitz</h1>
        <div className="card stack">
          <p>
            You have <strong>{BLITZ_SECONDS} seconds</strong>. Pick the right article for as many nouns as you can.
          </p>
          <p>
            Every 5 in a row raises your <strong>combo multiplier</strong> (up to ×4). A wrong answer resets it.
          </p>
          <p className="small muted">Keys: 1 = der · 2 = die · 3 = das</p>
          <div className="legend">
            <span className="art art-m">der</span> masculine <span className="art art-f">die</span> feminine <span className="art art-n">das</span> neuter
          </div>
          <p className="small muted">{GENDER_NOUNS.length} nouns in the pool · Personal best: {getProgress().stats.blitzBest}</p>
        </div>
        <button className="btn btn-primary btn-big" onClick={start}>
          Anstoß! (Kick off)
        </button>
        <RulesCard />
      </div>
    );
  }

  if (phase === 'done') {
    const accuracy = answered ? Math.round((correct / answered) * 100) : 0;
    return (
      <div className="stack">
        <div className="card center stack">
          <div className="empty-icon">{score > prevBest ? '🏆' : '⏱️'}</div>
          <h2>{score > prevBest ? 'Neuer Rekord!' : 'Abpfiff! (Final whistle)'}</h2>
          <p className="score-big">{score}</p>
          <p>
            {correct}/{answered} correct ({accuracy}%) · best combo {bestCombo} · <strong>+{score} XP</strong>
          </p>
          <div className="row center">
            <button className="btn btn-primary" onClick={start}>
              Play again
            </button>
            <a className="btn" href={href()}>
              Home
            </a>
          </div>
        </div>
        {missed.length > 0 && (
          <div className="card">
            <h2>Words to remember</h2>
            <ul className="missed">
              {missed.map((m) => {
                const hint = genderHint(m);
                return (
                  <li key={m.id}>
                    <span className={`art art-${m.gender}`}>{ARTICLE[m.gender!]}</span> {m.de} <span className="muted small">– {m.en}</span>
                    {hint && <span className={`missed-hint small ${hint.exception ? 'exception' : ''}`}>{hint.exception ? '⚠️' : '💡'} {hint.text}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        <RulesCard />
      </div>
    );
  }

  const mult = comboMultiplier(combo);
  return (
    <div className="stack blitz">
      <div className="blitz-hud">
        <span className={`timer ${timeLeft <= 10 ? 'low' : ''}`}>⏱ {timeLeft}s</span>
        <span className="blitz-score">{score}</span>
        <span className={`combo ${mult > 1 ? 'hot' : ''}`}>
          🔥 {combo} {mult > 1 && <strong>×{mult}</strong>}
        </span>
      </div>
      <ProgressBar value={timeLeft / BLITZ_SECONDS} label="Time left" />
      <div className="blitz-word card">
        <div className="blitz-de">{item?.de}</div>
        <div className="muted">{item?.en}</div>
        <div className={`blitz-flash ${flash ? (flash.ok ? 'ok' : 'bad') : ''}`} key={answered}>
          {flash?.ok === false ? `✗ ${flash.text}` : flash?.text}
        </div>
      </div>
      <div className="blitz-buttons">
        {ARTS.map((a) => (
          <button key={a.art} className={`btn blitz-btn art-bg-${a.art}`} onClick={() => answer(a.art)}>
            {a.art}
            <span className="btn-sub">{a.key}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function RulesCard() {
  return (
    <div className="card">
      <h2>Cheat sheet: gender patterns</h2>
      <ul className="rules">
        {RULES.map(([art, text]) => (
          <li key={art}>
            <span className={`art art-${art === 'der' ? 'm' : art === 'die' ? 'f' : 'n'}`}>{art}</span> {text}
          </li>
        ))}
      </ul>
      <p className="small muted">Compound nouns take the gender of the last part: das Fußball·spiel.</p>
      <a className="btn" href={href('grammar', 'articles')}>
        📚 Full gender guide &amp; practice
      </a>
    </div>
  );
}
