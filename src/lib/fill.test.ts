import { describe, expect, it } from 'vitest';
import { checkAnswer, editDistance, foldGerman, splitBlank } from './fill';

describe('foldGerman', () => {
  it('treats umlaut spellings, case and edge punctuation as equal', () => {
    expect(foldGerman('Größer.')).toBe(foldGerman('groesser'));
    expect(foldGerman('  Käse ')).toBe(foldGerman('kaese'));
    expect(foldGerman('am   größten')).toBe('am groessten');
  });
});

describe('checkAnswer', () => {
  it('accepts the exact answer with no note', () => {
    expect(checkAnswer('größer', ['größer'], false)).toEqual({ verdict: 'correct' });
  });

  it('accepts ae/oe/ue/ss spellings and points out the proper spelling', () => {
    expect(checkAnswer('groesser', ['größer'], false)).toEqual({ verdict: 'correct', note: 'Written correctly: größer' });
  });

  it('forgives capitalisation but mentions it', () => {
    expect(checkAnswer('kaffee', ['Kaffee'], false).verdict).toBe('correct');
    expect(checkAnswer('kaffee', ['Kaffee'], false).note).toBe('Written correctly: Kaffee');
  });

  it('accepts any listed alternative', () => {
    expect(checkAnswer('ins', ['ins', 'in das'], false).verdict).toBe('correct');
    expect(checkAnswer('in das', ['ins', 'in das'], false).verdict).toBe('correct');
  });

  it('nudges a one-letter slip only when asked to', () => {
    expect(checkAnswer('Schiedsrichtr', ['Schiedsrichter'], true).verdict).toBe('close');
    expect(checkAnswer('Schiedsrichtr', ['Schiedsrichter'], false).verdict).toBe('wrong');
  });

  it('does not nudge short words, where one letter is a different word', () => {
    expect(checkAnswer('Tor', ['Tag'], true).verdict).toBe('wrong');
  });

  it('marks wrong and empty answers wrong', () => {
    expect(checkAnswer('einen', ['den'], true).verdict).toBe('wrong');
    expect(checkAnswer('  ', ['den'], false).verdict).toBe('wrong');
  });
});

describe('helpers', () => {
  it('computes a capped edit distance', () => {
    expect(editDistance('katze', 'katzen')).toBe(1);
    expect(editDistance('katze', 'hund')).toBeGreaterThan(1);
  });

  it('splits at the blank', () => {
    expect(splitBlank('Ich ___ gern.')).toEqual(['Ich ', ' gern.']);
  });
});
