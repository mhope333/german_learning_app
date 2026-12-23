import { useEffect, useRef, useState } from 'react';
import { Empty, ProgressBar, SpeakButton } from '../../components/ui';
import { SCENES, sceneById } from '../../data/roleplay';
import { dialogOpen } from '../../lib/dialog';
import { recordScene, scenePercent, sceneXp } from '../../lib/progress';
import { XP } from '../../lib/xp';
import { shuffle } from '../../lib/random';
import { href, navigate } from '../../router';
import { updateProgress, useProgress } from '../../store';
import type { Scene, SceneChoice, SceneGrade, SceneLine } from '../../types';

const GRADES: Record<SceneGrade, { icon: string; label: string }> = {
  great: { icon: '🌟', label: 'Perfekt' },
  ok: { icon: '👍', label: 'Okay' },
  awkward: { icon: '😬', label: 'Awkward' },
};

const substitute = (text: string, name: string) => text.replace(/\{name\}/g, name);

export function Roleplay({ sceneId }: { sceneId?: string }) {
  const [showEnglish, setShowEnglish] = useState(false);
  const scene = sceneId ? sceneById(sceneId) : undefined;
  if (scene) return <SceneRun key={scene.id} scene={scene} showEnglish={showEnglish} onToggleEnglish={setShowEnglish} />;
  return <SceneIndex invalid={sceneId !== undefined} />;
}

function SceneIndex({ invalid }: { invalid: boolean }) {
  const p = useProgress();
  return (
    <div className="stack">
      <h1>🎭 Role-play</h1>
      {invalid && <p className="feedback bad">That scene doesn’t exist. Pick one below.</p>}
      <p className="muted">Practise real conversations. Choose what to say in each moment and see how it lands: Perfekt, Okay or Awkward. Earn a little XP for good replies.</p>
      <ul className="quiz-grid">
        {SCENES.map((s) => {
          const best = p.quizBest[`scene-${s.id}`];
          return (
            <li key={s.id}>
              <a className="quiz-tile" href={href('roleplay', s.id)}>
                <span className="quiz-emoji">{s.emoji}</span>
                <span className="quiz-name">{s.title}</span>
                <span className="small muted">{s.description}</span>
                <span className="small muted">{best === undefined ? 'Not played' : best === 100 ? '🌟 Perfekt' : `Best ${best}%`}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface Played {
  choice: SceneChoice;
}

function Bubble({ line, who, side, name, showEnglish, speak = false }: { line: SceneLine; who: string; side: 'them' | 'me'; name: string; showEnglish: boolean; speak?: boolean }) {
  const de = substitute(line.de, name);
  return (
    <div className={`bubble bubble-${side}`}>
      <span className="bubble-who small muted">{line.who ?? who}</span>
      <p>
        {de} {speak && <SpeakButton text={de} />}
      </p>
      {showEnglish && <p className="small muted bubble-en">{substitute(line.en, name)}</p>}
    </div>
  );
}

function SceneRun({ scene, showEnglish, onToggleEnglish }: { scene: Scene; showEnglish: boolean; onToggleEnglish: (v: boolean) => void }) {
  const p = useProgress();
  const name = p.settings.name.trim() || 'Alex';
  const speaker = scene.partner.split(' (')[0].split(' and ')[0];

  const [index, setIndex] = useState(0);
  const [options, setOptions] = useState(() => shuffle(scene.turns[0].choices));
  const [picked, setPicked] = useState<SceneChoice | null>(null);
  const [played, setPlayed] = useState<Played[]>([]);
  const [done, setDone] = useState(false);
  const [prevBest, setPrevBest] = useState<number | undefined>();
  const currentRef = useRef<HTMLDivElement>(null);
  const resultsTitleRef = useRef<HTMLHeadingElement>(null);

  const turn = scene.turns[index];
  const isLast = index === scene.turns.length - 1;
  const tally = (list: Played[]) => ({
    great: list.filter((x) => x.choice.grade === 'great').length,
    ok: list.filter((x) => x.choice.grade === 'ok').length,
    turns: scene.turns.length,
  });

  const choose = (choice: SceneChoice) => {
    if (picked !== null) return;
    setPicked(choice);
  };

  const next = () => {
    if (picked === null) return;
    const all = [...played, { choice: picked }];
    setPlayed(all);
    if (isLast) {
      setPrevBest(p.quizBest[`scene-${scene.id}`]);
      // Recorded here (an event handler) rather than in an effect so it can never run twice.
      updateProgress((prog, today) => recordScene(prog, scene.id, tally(all), today));
      setDone(true);
    } else {
      setIndex(index + 1);
      setOptions(shuffle(scene.turns[index + 1].choices));
      setPicked(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setOptions(shuffle(scene.turns[0].choices));
    setPicked(null);
    setPlayed([]);
    setDone(false);
  };

  useEffect(() => {
    if (index > 0) currentRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [index]);

  useEffect(() => {
    if (done) {
      resultsTitleRef.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [done]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done || dialogOpen() || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      // The English checkbox keeps focus after a click; only Space belongs to it.
      if (target.tagName === 'INPUT' && (target as HTMLInputElement).type !== 'checkbox') return;
      if (e.key === ' ' && target.tagName === 'INPUT') return;
      if ((e.key === 'Enter' || e.key === ' ') && target.closest('button, a[href]')) return;
      if (picked === null) {
        const n = Number(e.key);
        if (n >= 1 && n <= options.length) choose(options[n - 1]);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (done) {
    const result = tally(played);
    const pct = scenePercent(result);
    const awkward = result.turns - result.great - result.ok;
    const verdict = pct === 100 ? ['🌟', 'Perfekt! Wie ein Muttersprachler!'] : pct >= 75 ? ['🏆', 'Sehr gut!'] : pct >= 50 ? ['👍', 'Gut gemacht!'] : ['💪', 'Weiter üben! Keep practising!'];
    return (
      <div className="stack">
        <a href={href('roleplay')} className="back">
          ← Role-play
        </a>
        <Empty icon={verdict[0]} title={verdict[1]} titleRef={resultsTitleRef}>
          <p className="score-big">{pct}%</p>
          <p className="muted">
            🌟 {result.great} · 👍 {result.ok} · 😬 {awkward}
          </p>
          <p>
            <strong>+{sceneXp(result)} XP</strong>
            {prevBest !== undefined && pct > prevBest && <span className="pill pill-new">New best!</span>}
          </p>
          <div className="row">
            <button className="btn btn-primary" onClick={restart}>
              Play again
            </button>
            <button className="btn" onClick={() => navigate('roleplay')}>
              Other scenes
            </button>
          </div>
        </Empty>
        <section className="card">
          <h2>How it went</h2>
          <ul className="scene-review">
            {played.map((x, i) => {
              const best = scene.turns[i].choices.find((c) => c.grade === 'great');
              return (
                <li key={i}>
                  <span className="small muted">{substitute(scene.turns[i].line.de, name)}</span>
                  <span>
                    {GRADES[x.choice.grade].icon} <strong>{substitute(x.choice.de, name)}</strong>
                  </span>
                  {x.choice.grade !== 'great' && best && <span className="small muted">Better: {substitute(best.de, name)}</span>}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    );
  }

  const best = turn.choices.find((c) => c.grade === 'great');

  return (
    <div className="stack">
      <div className="session-head">
        <a href={href('roleplay')} className="back">
          ← {scene.emoji} {scene.title}
        </a>
        <label className="small muted scene-toggle">
          <input type="checkbox" checked={showEnglish} onChange={(e) => onToggleEnglish(e.target.checked)} /> English
        </label>
      </div>
      <ProgressBar value={(index + (picked !== null ? 1 : 0)) / scene.turns.length} label="Scene progress" />

      {index === 0 && (
        <p className="card scene-setup small">
          <strong>{scene.partner}.</strong> {scene.setup}
        </p>
      )}

      <div className="chat">
        {played.map((x, i) => (
          <div key={i} className="chat-past">
            <Bubble line={scene.turns[i].line} who={speaker} side="them" name={name} showEnglish={showEnglish} />
            <Bubble line={x.choice} who="You" side="me" name={name} showEnglish={showEnglish} />
            {x.choice.reaction && <Bubble line={x.choice.reaction} who={scene.turns[i].line.who ?? speaker} side="them" name={name} showEnglish={showEnglish} />}
          </div>
        ))}
        <div ref={currentRef} className="chat-now">
          <Bubble line={turn.line} who={speaker} side="them" name={name} showEnglish={showEnglish} speak />
          {picked !== null && <Bubble line={picked} who="You" side="me" name={name} showEnglish={showEnglish} />}
          {picked?.reaction && <Bubble line={picked.reaction} who={turn.line.who ?? speaker} side="them" name={name} showEnglish={showEnglish} speak />}
        </div>
      </div>

      {picked === null ? (
        <div className="card question">
          <p className="small muted">
            Turn {index + 1} of {scene.turns.length}. What do you say?
          </p>
          <div className="options">
            {options.map((c, i) => (
              <button key={c.de} className="option" onClick={() => choose(c)}>
                <span className="opt-key">{i + 1}</span>
                <span className="reply-text">
                  {substitute(c.de, name)}
                  {showEnglish && <span className="small muted">{substitute(c.en, name)}</span>}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className={`feedback verdict verdict-${picked.grade}`}>
            <strong>
              {GRADES[picked.grade].icon} {GRADES[picked.grade].label}
            </strong>
            <p className="small">{picked.feedback}</p>
            {picked.grade !== 'great' && best && (
              <p className="small">
                <strong>Better:</strong> {substitute(best.de, name)} <span className="muted">({substitute(best.en, name)})</span>
              </p>
            )}
            <p className="small muted">Earns +{picked.grade === 'great' ? XP.sceneGreat : picked.grade === 'ok' ? XP.sceneOk : 0} XP</p>
          </div>
          <button className="btn btn-primary btn-big" onClick={next} autoFocus>
            {isLast ? 'See results' : 'Continue →'}
          </button>
        </>
      )}
      <p className="small muted center keyhint">Keys: 1–3 reply · Enter continue</p>
    </div>
  );
}
