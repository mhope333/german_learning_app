import type { ReactNode, Ref } from 'react';
import { ARTICLE } from '../data/vocab';
import { canSpeak, speak } from '../lib/speech';
import { pushToast, useToasts } from '../store';
import type { VocabItem } from '../types';

export function ProgressBar({ value, label, className = '' }: { value: number; label?: string; className?: string }) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div className={`bar ${className}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="bar-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Ring({ value, children, size = 120 }: { value: number; children?: ReactNode; size?: number }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const v = Math.min(1, Math.max(0, value));
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
        <circle cx="60" cy="60" r={r} className="ring-bg" />
        <circle
          cx="60"
          cy="60"
          r={r}
          className={`ring-fg ${v >= 1 ? 'done' : ''}`}
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - v)}
          transform="rotate(-90 60 60)"
        />
      </svg>
      <div className="ring-label">{children}</div>
    </div>
  );
}

/** German word with its article colour-coded (der = blue, die = red, das = green). */
export function GermanWord({ item }: { item: VocabItem }) {
  if (item.kind !== 'noun' || !item.gender) return <span>{item.de}</span>;
  return (
    <span>
      <span className={`art art-${item.gender}`}>{ARTICLE[item.gender]}</span> {item.de}
      {item.gender === 'pl' && <span className="muted small"> (pl.)</span>}
    </span>
  );
}

export function SpeakButton({ text, label = 'Listen' }: { text: string; label?: string }) {
  if (!canSpeak()) return null;
  return (
    <button
      type="button"
      className="icon-btn"
      aria-label={`${label}: ${text}`}
      title={label}
      onClick={(e) => {
        e.stopPropagation();
        if (!speak(text)) {
          pushToast({
            kind: 'error',
            text: 'No offline German (Germany) voice is available. Install a German (Germany) voice on your device, then try again.',
          }, 6000);
        }
      }}
    >
      🔊
    </button>
  );
}

export function Toasts() {
  const toasts = useToasts();
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.kind}`}>
          {t.icon && <span className="toast-icon">{t.icon}</span>}
          {t.text}
        </div>
      ))}
    </div>
  );
}

export function Empty({ icon, title, children, titleRef }: { icon: string; title: string; children?: ReactNode; titleRef?: Ref<HTMLHeadingElement> }) {
  return (
    <div className="empty">
      <div className="empty-icon">{icon}</div>
      <h2 ref={titleRef} tabIndex={titleRef ? -1 : undefined}>{title}</h2>
      {children}
    </div>
  );
}
