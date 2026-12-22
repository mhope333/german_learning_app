import type { ReactNode } from 'react';
import { todayKey } from '../lib/dates';
import { currentStreak } from '../lib/streak';
import { levelProgress } from '../lib/xp';
import { href, type Route } from '../router';
import { useProgress } from '../store';
import { ProgressBar, Toasts } from './ui';

const NAV = [
  { page: 'home', label: 'Home', icon: '🏠', to: href() },
  { page: 'flashcards', label: 'Cards', icon: '🃏', to: href('flashcards') },
  { page: 'quiz', label: 'Quiz', icon: '❓', to: href('quiz') },
  { page: 'grammar', label: 'Grammar', icon: '📚', to: href('grammar') },
  { page: 'blitz', label: 'Blitz', icon: '⚡', to: href('blitz') },
  { page: 'progress', label: 'Progress', icon: '🏆', to: href('progress') },
] as const;

export function Layout({ route, children }: { route: Route; children: ReactNode }) {
  const p = useProgress();
  const lvl = levelProgress(p.xp);
  const streak = currentStreak(p.daily, todayKey());

  return (
    <div className="app">
      <header className="topbar">
        <a href={href()} className="brand">
          <span aria-hidden="true">⛪⚽</span> <span className="brand-text">Kölsch &amp; Kicker</span>
        </a>
        <div className="topbar-stats">
          <span className="chip" title="Daily-goal streak">🔥 {streak}</span>
          <a className="chip chip-level" href={href('progress')} title={`${lvl.current}/${lvl.needed} XP to next level`}>
            Lv {lvl.level}
            <ProgressBar value={lvl.pct} label="Level progress" className="bar-mini" />
          </a>
          <a className="icon-btn" href={href('settings')} aria-label="Settings" title="Settings">
            ⚙️
          </a>
        </div>
      </header>

      <main className="content">{children}</main>

      <nav className="bottomnav" aria-label="Main">
        {NAV.map((n) => (
          <a key={n.page} href={n.to} className={route.page === n.page ? 'active' : ''} aria-current={route.page === n.page ? 'page' : undefined}>
            <span className="nav-icon" aria-hidden="true">
              {n.icon}
            </span>
            {n.label}
          </a>
        ))}
      </nav>
      <Toasts />
    </div>
  );
}
