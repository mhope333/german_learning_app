import { useEffect, useState } from 'react';
import { RichText, RuleDialog } from '../../components/grammar';
import { dialogOpen } from '../../lib/dialog';
import { Empty, ProgressBar } from '../../components/ui';
import { grammarSetById, ruleById } from '../../data/grammar';
import { MIXED_ID, buildPractice, requeue } from '../../lib/practice';
import { href } from '../../router';
import type { Question } from '../../types';

const isGenderQuestion = (options: string[]) => options.length === 3 && options.every((o) => ['der', 'die', 'das'].includes(o));

export function Practice({ setId }: { setId: string }) {
  if (setId !== MIXED_ID && !grammarSetById(setId)) {
    return (
      <Empty icon="🤷" title="Topic not found">
        <a className="btn btn-primary" href={href('grammar')}>
          All grammar topics
        </a>
      </Empty>
    );
  }
  return <PracticeRun key={setId} setId={setId} />;
}

function PracticeRun({ setId }: { setId: string }) {
  const set = grammarSetById(setId);
  const title = set ? `${set.emoji} ${set.name}` : '🎲 Mixed practice';
  const backTo = set ? href('grammar', set.id) : href('grammar');

  const [deck, setDeck] = useState(() => buildPractice(setId));
  const [total, setTotal] = useState(deck.length);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [missed, setMissed] = useState<Question[]>([]);
  const [cleared, setCleared] = useState(0);
  const [peeks, setPeeks] = useState(0);
  const [openRule, setOpenRule] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const q = deck[index];
  const missedBefore = (id: string) => missed.some((m) => m.id === id);
  const fromSet = q?.rule ? ruleById(q.rule)?.set : undefined;

  const showRule = (ruleId: string | undefined) => {
    if (!ruleId) return;
    setOpenRule(ruleId);
    if (!done) setPeeks((n) => n + 1);
  };

  const choose = (option: string) => {
    if (chosen !== null) return;
    setChosen(option);
    if (option === q.answer) {
      setCleared((c) => c + 1);
    } else {
      if (!missedBefore(q.id)) setMissed((m) => [...m, q]);
      setDeck((d) => requeue(d, index));
    }
  };

  const next = () => {
    if (chosen === null) return;
    if (index + 1 >= deck.length) setDone(true);
    else {
      setIndex((i) => i + 1);
      setChosen(null);
    }
  };

  const restart = () => {
    const fresh = buildPractice(setId);
    setDeck(fresh);
    setTotal(fresh.length);
    setIndex(0);
    setChosen(null);
    setMissed([]);
    setCleared(0);
    setPeeks(0);
    setDone(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done || dialogOpen() || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).tagName === 'BUTTON') return;
      if (e.key === 'r' || e.key === 'R') {
        showRule(q.rule);
      } else if (chosen === null) {
        const n = Number(e.key);
        if (n >= 1 && n <= q.options.length) choose(q.options[n - 1]);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const dialog = <RuleDialog ruleId={openRule} onClose={() => setOpenRule(null)} />;

  if (done) {
    const firstTry = total - missed.length;
    return (
      <div className="stack">
        <a href={backTo} className="back">
          ← {title}
        </a>
        <Empty icon={missed.length === 0 ? '🌟' : '💪'} title={missed.length === 0 ? 'Alles richtig!' : 'Geschafft! All cleared.'}>
          <p className="score-big">
            {firstTry} / {total}
          </p>
          <p className="muted">
            right first time · 📖 rule checked {peeks} {peeks === 1 ? 'time' : 'times'}
          </p>
          <p className="small muted">Practice doesn’t earn XP.</p>
        </Empty>
        {missed.length > 0 && (
          <section className="card">
            <h2>Worth another look</h2>
            <ul className="practice-missed">
              {missed.map((m) => (
                <li key={m.id}>
                  <span className="practice-missed-q">
                    <span>{m.prompt}</span>
                    <strong>{m.answer}</strong>
                  </span>
                  {m.rule && (
                    <button type="button" className="btn btn-rule" onClick={() => showRule(m.rule)}>
                      📖 Rule
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="row">
          <button className="btn btn-primary" onClick={restart}>
            Practise again
          </button>
          {set ? (
            <>
              <a className="btn" href={href('grammar', set.id)}>
                Read the guide
              </a>
              <a className="btn" href={href('quiz', `grammar-${set.id}`)}>
                Take the quiz <span className="btn-sub">earns XP</span>
              </a>
            </>
          ) : (
            <a className="btn" href={href('grammar')}>
              All grammar topics
            </a>
          )}
        </div>
        {dialog}
      </div>
    );
  }

  if (!q) return <Empty icon="🤷" title="No questions found" />;
  const gender = isGenderQuestion(q.options);

  return (
    <div className="stack">
      <div className="session-head">
        <a href={backTo} className="back">
          ← {title}
        </a>
        <span className="small muted">
          ✅ {cleared} / {total} cleared
        </span>
      </div>
      <ProgressBar value={cleared / total} label="Practice progress" />

      <div className="card question">
        <div className="practice-meta">
          <span className="small muted">
            {fromSet && !set ? `${fromSet.emoji} ${fromSet.name}` : `Question ${index + 1} of ${deck.length}`}
            {missedBefore(q.id) && chosen === null && ' · 🔁 Second chance'}
          </span>
          {q.rule && (
            <button type="button" className="btn btn-rule" onClick={() => showRule(q.rule)} aria-keyshortcuts="r">
              📖 Rule
            </button>
          )}
        </div>
        <h2 className="q-prompt">{q.prompt}</h2>
        <div className={`options ${gender ? 'options-gender' : ''}`}>
          {q.options.map((o, i) => {
            const state = chosen === null ? '' : o === q.answer ? 'correct' : o === chosen ? 'wrong' : 'dim';
            return (
              <button key={o} className={`option ${state} ${gender ? `opt-${o}` : ''}`} onClick={() => choose(o)} disabled={chosen !== null}>
                <span className="opt-key">{i + 1}</span>
                {o}
              </button>
            );
          })}
        </div>
        {chosen !== null && (
          <div className={`feedback ${chosen === q.answer ? 'ok' : 'bad'}`}>
            <strong>{chosen === q.answer ? 'Richtig! ✅' : `Not quite. Answer: ${q.answer}`}</strong>
            {q.explanation && (
              <p className="small">
                <RichText text={q.explanation} />
              </p>
            )}
            {chosen !== q.answer && <p className="small muted">🔁 This one will come back in a few questions.</p>}
          </div>
        )}
      </div>

      {chosen !== null && (
        <button className="btn btn-primary btn-big" onClick={next} autoFocus>
          {index + 1 >= deck.length ? 'Finish' : 'Next →'}
        </button>
      )}
      <p className="small muted center keyhint">Keys: 1–4 answer · R rule · Enter next</p>
      {dialog}
    </div>
  );
}
