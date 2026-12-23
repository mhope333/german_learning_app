import { RuleView } from '../components/grammar';
import { Empty } from '../components/ui';
import { fillSetById } from '../data/fill';
import { GRAMMAR_SETS, grammarSetById } from '../data/grammar';
import { MIXED_ID, MIXED_LENGTH } from '../lib/practice';
import { href } from '../router';
import { useProgress } from '../store';
import type { GrammarSet } from '../types';

const bestLabel = (best: number | undefined) => (best === undefined ? 'Quiz not played' : best === 100 ? '⛳ Quiz 100%' : `Quiz best ${best}%`);

export function Grammar({ setId }: { setId?: string }) {
  const p = useProgress();
  if (setId) {
    const set = grammarSetById(setId);
    return set ? (
      <Guide key={set.id} set={set} />
    ) : (
      <Empty icon="🤷" title="Topic not found">
        <a className="btn btn-primary" href={href('grammar')}>
          All grammar topics
        </a>
      </Empty>
    );
  }

  return (
    <div className="stack">
      <h1>📚 Grammar</h1>
      <p className="muted">
        Read a rule guide, then practise at your own pace. In practice there is no timer and no score to protect: tap <strong>📖 Rule</strong> whenever you want
        to check the rule. Missed questions come back until you get them right. Practice doesn’t earn XP; take the quiz when you’re ready.
      </p>
      <a className="action action-grammar" href={href('grammar', MIXED_ID, 'practice')}>
        <span className="action-icon">🎲</span>
        <span className="action-title">Mixed practice</span>
        <span className="action-sub">{MIXED_LENGTH} questions from every topic</span>
      </a>
      {(['A1', 'A2'] as const).map((level) => (
        <section key={level} className="stack">
          <h2>{level === 'A1' ? 'A1 · The basics' : 'A2 · Next steps'}</h2>
          <ul className="grammar-list">
            {GRAMMAR_SETS.filter((g) => g.level === level).map((g) => (
              <li key={g.id}>
                <a className="grammar-tile" href={href('grammar', g.id)}>
                  <span className="quiz-emoji" aria-hidden="true">
                    {g.emoji}
                  </span>
                  <span className="grammar-main">
                    <span className="quiz-name">{g.name}</span>
                    <span className="small muted">{g.description}</span>
                    <span className="small muted">
                      {g.rules.length} rules · {g.questions.length} questions · {bestLabel(p.quizBest[`grammar-${g.id}`])}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Guide({ set }: { set: GrammarSet }) {
  const p = useProgress();
  const i = GRAMMAR_SETS.indexOf(set);
  const prev = GRAMMAR_SETS[i - 1];
  const next = GRAMMAR_SETS[i + 1];
  const actions = (
    <div className="row">
      <a className="btn btn-primary" href={href('grammar', set.id, 'practice')}>
        🎯 Practise
        <span className="btn-sub">No XP · rules on tap</span>
      </a>
      <a className="btn" href={href('quiz', `grammar-${set.id}`)}>
        ❓ Take the quiz
        <span className="btn-sub">{bestLabel(p.quizBest[`grammar-${set.id}`])}</span>
      </a>
      {fillSetById(set.id) && (
        <a className="btn" href={href('fill', set.id)}>
          ✍️ Fill in the blank
          <span className="btn-sub">Type the answer · earns XP</span>
        </a>
      )}
    </div>
  );

  return (
    <div className="stack">
      <a href={href('grammar')} className="back">
        ← Grammar
      </a>
      <div>
        <h1>
          {set.emoji} {set.name} <span className="badge">{set.level}</span>
        </h1>
        <p className="muted">{set.description}</p>
      </div>
      {actions}
      {set.rules.map((r, n) => (
        <section key={r.id} className="card">
          <p className="small muted">
            Rule {n + 1} of {set.rules.length}
          </p>
          <RuleView rule={r} heading="h2" />
        </section>
      ))}
      {actions}
      <nav className="guide-nav" aria-label="Other grammar topics">
        {prev ? (
          <a className="btn" href={href('grammar', prev.id)}>
            ← {prev.emoji} {prev.name}
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a className="btn" href={href('grammar', next.id)}>
            {next.emoji} {next.name} →
          </a>
        )}
      </nav>
    </div>
  );
}
