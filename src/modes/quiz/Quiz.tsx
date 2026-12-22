import { useEffect, useState } from 'react';
import { RuleDialog } from '../../components/grammar';
import { dialogOpen } from '../../lib/dialog';
import { Empty, ProgressBar } from '../../components/ui';
import { recordQuiz, quizXp } from '../../lib/progress';
import { QUIZZES, buildQuiz, quizById } from '../../lib/quiz';
import { href, navigate } from '../../router';
import { updateProgress, useProgress } from '../../store';

const isGenderQuestion = (options: string[]) => options.length === 3 && options.every((o) => ['der', 'die', 'das'].includes(o));

export function Quiz({ quizId }: { quizId?: string }) {
  const p = useProgress();
  const def = quizId ? quizById(quizId) : undefined;
  if (def) return <QuizRun key={def.id} quizId={def.id} />;

  const section = (kind: 'topic' | 'grammar', title: string) => (
    <section className="stack">
      <h2>{title}</h2>
      {kind === 'grammar' && (
        <p className="small muted">
          Want to revise first? <a className="link" href={href('grammar')}>📚 Read the rule guides and practise without pressure.</a>
        </p>
      )}
      <ul className="quiz-grid">
        {QUIZZES.filter((q) => q.kind === kind).map((q) => {
          const best = p.quizBest[q.id];
          return (
            <li key={q.id}>
              <a className="quiz-tile" href={href('quiz', q.id)}>
                <span className="quiz-emoji">{q.emoji}</span>
                <span className="quiz-name">{q.name}</span>
                <span className="small muted">{best === undefined ? 'Not played' : best === 100 ? '⛳ 100%' : `Best ${best}%`}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );

  return (
    <div className="stack">
      <h1>❓ Quizzes</h1>
      <p className="muted">10 multiple-choice questions. +10 XP per correct answer, +20 for finishing and +50 for a perfect round.</p>
      <p className="small muted">
        Prefer typing? Try <a className="link" href={href('fill')}>✍️ Fill in the blank</a> or a <a className="link" href={href('roleplay')}>🎭 role-play</a>.
      </p>
      {section('topic', 'Topics')}
      {section('grammar', 'Grammar')}
    </div>
  );
}

function QuizRun({ quizId }: { quizId: string }) {
  const def = quizById(quizId)!;
  const [questions, setQuestions] = useState(() => buildQuiz(quizId));
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [gender, setGender] = useState({ answered: 0, correct: 0 });
  const [done, setDone] = useState(false);
  const [prevBest, setPrevBest] = useState<number | undefined>();
  const [openRule, setOpenRule] = useState<string | null>(null);
  const p = useProgress();

  const q = questions[index];
  const isLast = index === questions.length - 1;

  const choose = (option: string) => {
    if (chosen !== null) return;
    setChosen(option);
    const ok = option === q.answer;
    if (ok) setCorrect((c) => c + 1);
    if (isGenderQuestion(q.options)) setGender((g) => ({ answered: g.answered + 1, correct: g.correct + (ok ? 1 : 0) }));
  };

  const next = () => {
    if (chosen === null) return;
    if (isLast) {
      setPrevBest(p.quizBest[quizId]);
      // Recorded here (an event handler) rather than in an effect so it can never run twice.
      updateProgress((prog, today) => recordQuiz(prog, quizId, correct, questions.length, gender.answered, gender.correct, today));
      setDone(true);
    } else {
      setIndex((i) => i + 1);
      setChosen(null);
    }
  };

  const restart = () => {
    setQuestions(buildQuiz(quizId));
    setIndex(0);
    setChosen(null);
    setCorrect(0);
    setGender({ answered: 0, correct: 0 });
    setDone(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done || dialogOpen() || e.metaKey || e.ctrlKey || e.altKey) return;
      // A focused button already handles Enter/Space natively; don't double-fire.
      if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).tagName === 'BUTTON') return;
      if (chosen === null) {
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

  if (done) {
    const total = questions.length;
    const pct = Math.round((correct / total) * 100);
    const xp = quizXp(correct, total);
    const verdict =
      pct === 100 ? ['⛳', 'Hole in one! Perfekt!'] : pct >= 80 ? ['🏆', 'Sehr gut!'] : pct >= 50 ? ['👍', 'Gut gemacht!'] : ['💪', 'Weiter üben! Keep practising!'];
    return (
      <div className="stack">
        <a href={href('quiz')} className="back">
          ← Quizzes
        </a>
        <Empty icon={verdict[0]} title={verdict[1]}>
          <p className="score-big">
            {correct} / {total}
          </p>
          <p>
            <strong>+{xp} XP</strong>
            {prevBest !== undefined && pct > prevBest && <span className="pill pill-new">New best!</span>}
          </p>
          <div className="row">
            <button className="btn btn-primary" onClick={restart}>
              Play again
            </button>
            <button className="btn" onClick={() => navigate('quiz')}>
              Other quizzes
            </button>
          </div>
        </Empty>
      </div>
    );
  }

  if (!q) return <Empty icon="🤷" title="No questions found" />;

  return (
    <div className="stack">
      <div className="session-head">
        <a href={href('quiz')} className="back">
          ← {def.emoji} {def.name}
        </a>
        <span className="small muted">
          ✅ {correct} / {index + (chosen !== null ? 1 : 0)}
        </span>
      </div>
      <ProgressBar value={(index + (chosen !== null ? 1 : 0)) / questions.length} label="Quiz progress" />

      <div className="card question">
        <p className="small muted">Question {index + 1} of {questions.length}</p>
        <h2 className="q-prompt">{q.prompt}</h2>
        <div className={`options ${isGenderQuestion(q.options) ? 'options-gender' : ''}`}>
          {q.options.map((o, i) => {
            const state = chosen === null ? '' : o === q.answer ? 'correct' : o === chosen ? 'wrong' : 'dim';
            return (
              <button key={o} className={`option ${state} ${isGenderQuestion(q.options) ? `opt-${o}` : ''}`} onClick={() => choose(o)} disabled={chosen !== null}>
                <span className="opt-key">{i + 1}</span>
                {o}
              </button>
            );
          })}
        </div>
        {chosen !== null && (
          <div className={`feedback ${chosen === q.answer ? 'ok' : 'bad'}`}>
            <strong>{chosen === q.answer ? 'Richtig! ✅' : `Leider falsch. Answer: ${q.answer}`}</strong>
            {q.explanation && <p className="small">{q.explanation}</p>}
            {q.rule && (
              <button type="button" className="btn btn-rule feedback-rule" onClick={() => setOpenRule(q.rule ?? null)}>
                📖 See the rule
              </button>
            )}
          </div>
        )}
      </div>

      {chosen !== null && (
        <button className="btn btn-primary btn-big" onClick={next} autoFocus>
          {isLast ? 'See results' : 'Next →'}
        </button>
      )}
      <RuleDialog ruleId={openRule} onClose={() => setOpenRule(null)} />
    </div>
  );
}
