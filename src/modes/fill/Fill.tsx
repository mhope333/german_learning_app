import { useRef, useState, type FormEvent } from 'react';
import { RichText, RuleDialog } from '../../components/grammar';
import { Empty, ProgressBar } from '../../components/ui';
import { FILL_SETS, fillSetById } from '../../data/fill';
import { checkAnswer, buildFillRound, fillProgressId, splitBlank, type FillResult } from '../../lib/fill';
import { quizXp, recordQuiz } from '../../lib/progress';
import { href, navigate } from '../../router';
import { updateProgress, useProgress } from '../../store';
import type { FillSet } from '../../types';

const CHARS = ['ä', 'ö', 'ü', 'ß'];

export function Fill({ setId }: { setId?: string }) {
  const set = setId ? fillSetById(setId) : undefined;
  if (set) return <FillRun key={set.id} set={set} />;
  return <FillIndex invalid={setId !== undefined} />;
}

function FillIndex({ invalid }: { invalid: boolean }) {
  const p = useProgress();
  const tile = (s: FillSet) => {
    const best = p.quizBest[fillProgressId(s.id)];
    return (
      <li key={s.id}>
        <a className="quiz-tile" href={href('fill', s.id)}>
          <span className="quiz-emoji">{s.emoji}</span>
          <span className="quiz-name">{s.name}</span>
          <span className="small muted">{best === undefined ? 'Not played' : best === 100 ? '⛳ 100%' : `Best ${best}%`}</span>
        </a>
      </li>
    );
  };
  return (
    <div className="stack">
      <h1>✍️ Fill in the blank</h1>
      {invalid && <p className="feedback bad">That set doesn’t exist. Pick one below.</p>}
      <p className="muted">Type the missing word. Case and ae/oe/ue/ss spellings are forgiven. Scoring works like the quizzes: +10 XP per correct answer, +20 for finishing and +50 for a perfect round.</p>
      <section className="stack">
        <h2>Vocabulary</h2>
        <ul className="quiz-grid">{FILL_SETS.filter((s) => s.kind === 'vocab').map(tile)}</ul>
      </section>
      <section className="stack">
        <h2>Grammar</h2>
        <p className="small muted">
          Stuck on a rule? Each answer has a 📖 button, or <a className="link" href={href('grammar')}>read the guides first</a>.
        </p>
        <ul className="quiz-grid">{FILL_SETS.filter((s) => s.kind === 'grammar').map(tile)}</ul>
      </section>
    </div>
  );
}

function FillRun({ set }: { set: FillSet }) {
  const [round, setRound] = useState(() => buildFillRound(set));
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [nudged, setNudged] = useState(false);
  const [result, setResult] = useState<FillResult | null>(null);
  const [correct, setCorrect] = useState(0);
  const [missed, setMissed] = useState<{ sentence: string; typed: string }[]>([]);
  const [done, setDone] = useState(false);
  const [prevBest, setPrevBest] = useState<number | undefined>();
  const [openRule, setOpenRule] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const p = useProgress();

  const q = round[index];
  const isLast = index === round.length - 1;
  const progressId = fillProgressId(set.id);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (result !== null || !input.trim()) return;
    const res = checkAnswer(input, q.answers, q.nudge && !nudged);
    if (res.verdict === 'close') {
      setNudged(true);
      inputRef.current?.focus();
      return;
    }
    setResult(res);
    if (res.verdict === 'correct') setCorrect((c) => c + 1);
    else setMissed((m) => [...m, { sentence: q.sentence.replace('___', q.answers[0]), typed: input.trim() }]);
  };

  const next = () => {
    if (result === null) return;
    if (isLast) {
      setPrevBest(p.quizBest[progressId]);
      // Recorded here (an event handler) rather than in an effect so it can never run twice.
      updateProgress((prog, today) => recordQuiz(prog, progressId, correct, round.length, 0, 0, today));
      setDone(true);
    } else {
      setIndex((i) => i + 1);
      setInput('');
      setNudged(false);
      setResult(null);
    }
  };

  const restart = () => {
    setRound(buildFillRound(set));
    setIndex(0);
    setInput('');
    setNudged(false);
    setResult(null);
    setCorrect(0);
    setMissed([]);
    setDone(false);
  };

  const insert = (ch: string) => {
    const el = inputRef.current;
    if (!el || result !== null) return;
    const start = el.selectionStart ?? input.length;
    const end = el.selectionEnd ?? start;
    setInput(input.slice(0, start) + ch + input.slice(end));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + 1, start + 1);
    });
  };

  if (done) {
    const total = round.length;
    const pct = Math.round((correct / total) * 100);
    const verdict = pct === 100 ? ['⛳', 'Hole in one! Perfekt!'] : pct >= 80 ? ['🏆', 'Sehr gut!'] : pct >= 50 ? ['👍', 'Gut gemacht!'] : ['💪', 'Weiter üben! Keep practising!'];
    return (
      <div className="stack">
        <a href={href('fill')} className="back">
          ← Fill in the blank
        </a>
        <Empty icon={verdict[0]} title={verdict[1]}>
          <p className="score-big">
            {correct} / {total}
          </p>
          <p>
            <strong>+{quizXp(correct, total)} XP</strong>
            {prevBest !== undefined && pct > prevBest && <span className="pill pill-new">New best!</span>}
          </p>
          <div className="row">
            <button className="btn btn-primary" onClick={restart}>
              Play again
            </button>
            <button className="btn" onClick={() => navigate('fill')}>
              Other sets
            </button>
          </div>
        </Empty>
        {missed.length > 0 && (
          <section className="card">
            <h2>Worth another look</h2>
            <ul className="practice-missed">
              {missed.map((m) => (
                <li key={m.sentence}>
                  <span className="practice-missed-q">
                    <strong>{m.sentence}</strong>
                    <span className="small muted">You typed: {m.typed}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  if (!q) return <Empty icon="🤷" title="No questions found" />;

  const [before, after] = splitBlank(q.sentence);
  const state = result === null ? '' : result.verdict === 'correct' ? 'correct' : 'wrong';
  const answered = index + (result !== null ? 1 : 0);

  return (
    <div className="stack">
      <div className="session-head">
        <a href={href('fill')} className="back">
          ← {set.emoji} {set.name}
        </a>
        <span className="small muted">
          ✅ {correct} / {answered}
        </span>
      </div>
      <ProgressBar value={answered / round.length} label="Round progress" />

      <form className="card question" onSubmit={submit}>
        <p className="small muted">
          Question {index + 1} of {round.length}
        </p>
        <p className="fill-sentence">
          {before}
          <input
            key={q.id}
            ref={inputRef}
            className={`fill-input ${state}`}
            style={{ width: `${Math.min(24, Math.max(7, input.length + 2))}ch` }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={result !== null}
            autoFocus
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            lang="de"
            enterKeyHint="done"
            aria-label="Your answer"
          />
          {after}
        </p>
        <p className="fill-hint">
          <span className="pill">💡 {q.hint}</span>
        </p>
        {(set.kind === 'vocab' || result !== null) && q.translation && <p className="small muted">“{q.translation}”</p>}

        {result === null && (
          <>
            <div className="fill-chars" role="group" aria-label="German letters">
              {CHARS.map((ch) => (
                <button key={ch} type="button" className="btn fill-char" onMouseDown={(e) => e.preventDefault()} onClick={() => insert(ch)}>
                  {ch}
                </button>
              ))}
            </div>
            {nudged && <p className="feedback nudge">Close! Check your spelling and try once more.</p>}
            <button className="btn btn-primary" type="submit" disabled={!input.trim()}>
              Check
            </button>
          </>
        )}

        {result !== null && (
          <div className={`feedback ${result.verdict === 'correct' ? 'ok' : 'bad'}`}>
            <strong>{result.verdict === 'correct' ? 'Richtig! ✅' : `Leider falsch. Answer: ${q.answers[0]}`}</strong>
            {result.note && <p className="small">{result.note}</p>}
            {q.explanation && (
              <p className="small">
                <RichText text={q.explanation} />
              </p>
            )}
            {q.rule && (
              <button type="button" className="btn btn-rule feedback-rule" onClick={() => setOpenRule(q.rule ?? null)}>
                📖 See the rule
              </button>
            )}
          </div>
        )}
      </form>

      {result !== null && (
        <button className="btn btn-primary btn-big" onClick={next} autoFocus>
          {isLast ? 'See results' : 'Next →'}
        </button>
      )}
      <p className="small muted center keyhint">Enter checks your answer · ä ö ü ß buttons or ae oe ue ss</p>
      <RuleDialog ruleId={openRule} onClose={() => setOpenRule(null)} />
    </div>
  );
}
