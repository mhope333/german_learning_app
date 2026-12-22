import { useEffect, useRef, type ReactNode } from 'react';
import { ruleById } from '../data/grammar';
import type { GrammarRule, RuleBlock } from '../types';

/** Renders `**bold**` markup as <strong> without ever touching innerHTML. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          // Keep single tokens like "-en" from breaking at the hyphen.
          <strong key={i} className={part.includes(' ') ? undefined : 'nowrap'}>
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Block({ block }: { block: RuleBlock }) {
  switch (block.type) {
    case 'p':
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case 'tip':
    case 'trap':
      return (
        <p className={`rule-${block.type}`}>
          <span className="rule-callout-label">{block.type === 'tip' ? '💡 Tip' : '⚠️ Watch out'}</span> <RichText text={block.text} />
        </p>
      );
    case 'table':
      return (
        <div className="rule-table-wrap" tabIndex={0}>
          <table className="rule-table">
            <thead>
              <tr>
                {block.head.map((h, i) => (
                  <th key={i} scope="col">
                    <RichText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'examples':
      return (
        <ul className="rule-examples">
          {block.items.map(([de, en], i) => (
            <li key={i}>
              <span lang="de">
                <RichText text={de} />
              </span>
              <span className="small muted">
                <RichText text={en} />
              </span>
            </li>
          ))}
        </ul>
      );
  }
}

export function RuleView({ rule, heading = 'h3' }: { rule: GrammarRule; heading?: 'h2' | 'h3' }) {
  const H = heading;
  return (
    <div className="rule">
      <H className="rule-title">{rule.title}</H>
      {rule.blocks.map((b, i) => (
        <Block key={i} block={b} />
      ))}
    </div>
  );
}

/** A modal popup with the rule. Escape, the close button or a click on the backdrop closes it. */
export function RuleDialog({ ruleId, onClose, footer }: { ruleId: string | null; onClose: () => void; footer?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const found = ruleById(ruleId ?? undefined);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (found && !d.open) d.showModal();
    if (!found && d.open) d.close();
  }, [found]);

  return (
    <dialog
      ref={ref}
      className="rule-dialog"
      aria-label={found ? `Rule: ${found.rule.title}` : 'Grammar rule'}
      onClose={onClose}
      onKeyDown={(e) => {
        // Native Esc handling isn't reliable in every embedded browser, so close explicitly too.
        if (e.key === 'Escape') {
          e.preventDefault();
          e.currentTarget.close();
        }
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {found && (
        <div className="rule-dialog-body">
          <div className="rule-dialog-head">
            <span className="small muted">
              {found.set.emoji} {found.set.name}
            </span>
            <button type="button" className="icon-btn" aria-label="Close rule" onClick={() => ref.current?.close()}>
              ✕
            </button>
          </div>
          <RuleView rule={found.rule} heading="h2" />
          {footer}
        </div>
      )}
    </dialog>
  );
}
