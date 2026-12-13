import { useRef, useState } from 'react';
import { todayKey } from '../lib/dates';
import { DAILY_GOALS, initialProgress, type Direction, type Settings as S } from '../lib/progress';
import { MAX_IMPORT_BYTES, exportProgress, importProgress } from '../lib/storage';
import { pushToast, replaceProgress, updateProgress, useProgress } from '../store';

export function Settings() {
  const p = useProgress();
  const fileRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(p.settings.name);

  const set = (patch: Partial<S>) =>
    updateProgress((prog, today) => {
      const settings = { ...prog.settings, ...patch };
      const day = prog.daily[today];
      // Lowering the goal below today's XP should count today as met straight away.
      const daily = day && !day.met && day.xp >= settings.dailyGoal ? { ...prog.daily, [today]: { ...day, met: true } } : prog.daily;
      return { ...prog, settings, daily };
    });

  const doExport = () => {
    const blob = new Blob([exportProgress(p)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `koelsch-kicker-backup-${todayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    pushToast({ kind: 'info', text: 'Backup downloaded 💾' });
  };

  const doImport = async (file: File | undefined) => {
    if (!file) return;
    try {
      if (file.size > MAX_IMPORT_BYTES) throw new Error('That file is too large to be a progress backup.');
      const imported = importProgress(await file.text());
      if (!confirm(`Replace your current progress (${p.xp} XP) with the backup (${imported.xp} XP)?`)) return;
      replaceProgress(imported);
      setName(imported.settings.name);
      pushToast({ kind: 'info', text: 'Progress restored ✅' });
    } catch (e) {
      pushToast({ kind: 'error', text: e instanceof Error ? e.message : 'Import failed.' }, 6000);
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const reset = () => {
    if (!confirm('Delete ALL progress? This cannot be undone. (Export a backup first!)')) return;
    replaceProgress(initialProgress());
    setName(initialProgress().settings.name);
    pushToast({ kind: 'info', text: 'Progress reset.' });
  };

  return (
    <div className="stack">
      <h1>⚙️ Settings</h1>

      <section className="card stack">
        <label className="field">
          <span>Your name</span>
          <input
            value={name}
            maxLength={30}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => set({ name: name.trim() })}
            placeholder="for the greeting"
          />
        </label>

        <div className="field">
          <span>Daily XP goal</span>
          <div className="segmented" role="group" aria-label="Daily XP goal">
            {DAILY_GOALS.map((g) => (
              <button key={g} className={p.settings.dailyGoal === g ? 'active' : ''} onClick={() => set({ dailyGoal: g })}>
                {g}
              </button>
            ))}
          </div>
          <span className="small muted">≈ {Math.round(p.settings.dailyGoal / 5)} flashcards or {Math.max(1, Math.round(p.settings.dailyGoal / 100))} quiz per day.</span>
        </div>

        <label className="field">
          <span>New flashcards per day: {p.settings.newPerDay}</span>
          <input type="range" min={0} max={30} step={1} value={p.settings.newPerDay} onChange={(e) => set({ newPerDay: Number(e.target.value) })} />
        </label>

        <div className="field">
          <span>Flashcard direction</span>
          <div className="segmented" role="group" aria-label="Flashcard direction">
            {(
              [
                ['de-en', 'DE → EN'],
                ['mixed', 'Mixed'],
                ['en-de', 'EN → DE'],
              ] as [Direction, string][]
            ).map(([d, label]) => (
              <button key={d} className={p.settings.direction === d ? 'active' : ''} onClick={() => set({ direction: d })}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="card stack">
        <h2>Backup &amp; devices</h2>
        <p className="small muted">
          Progress is stored only in this browser on this device. Nothing is sent anywhere. Export a backup now and then, and use it to move
          your progress to another device (e.g. laptop → phone).
        </p>
        <div className="row">
          <button className="btn btn-primary" onClick={doExport}>
            Export backup
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}>
            Import backup
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => doImport(e.target.files?.[0])} />
        </div>
      </section>

      <section className="card stack">
        <h2>Danger zone</h2>
        <button className="btn btn-danger" onClick={reset}>
          Reset all progress
        </button>
      </section>

      <p className="small muted center">Kölsch &amp; Kicker · works offline · no tracking, no accounts, no ads.</p>
    </div>
  );
}
