import { describe, expect, it } from 'vitest';
import { GENDER_NOUNS } from '../data/vocab';
import type { VocabItem } from '../types';
import { genderHint } from './genderHints';

const noun = (de: string): VocabItem => {
  const v = GENDER_NOUNS.find((n) => n.de === de);
  if (!v) throw new Error(`${de} not in vocab`);
  return v;
};

describe('genderHint', () => {
  it('explains reliable suffixes', () => {
    expect(genderHint(noun('Rechnung'))?.text).toMatch(/-ung/);
    expect(genderHint(noun('Brötchen'))?.text).toMatch(/-chen/);
  });

  it('explains semantic groups and compounds', () => {
    expect(genderHint(noun('Montag'))?.text).toMatch(/Days of the week/);
    expect(genderHint(noun('Speisekarte'))?.text).toMatch(/die Karte → die Speisekarte/);
    expect(genderHint(noun('Kollegin'))?.text).toMatch(/der Kollege → die Kollegin/);
  });

  it('flags -e nouns that are not feminine as exceptions', () => {
    expect(genderHint(noun('Name'))).toMatchObject({ exception: true });
    expect(genderHint(noun('Suppe'))).not.toHaveProperty('exception');
  });

  it('stays quiet when no honest pattern applies', () => {
    for (const de of ['Kuchen', 'Ei', 'Stadion', 'Cousin', 'Pass']) expect(genderHint(noun(de)), de).toBeUndefined();
  });

  it('never claims a suffix rule the word breaks', () => {
    for (const v of GENDER_NOUNS) {
      const text = genderHint(v)?.text ?? '';
      if (/are always feminine|Most nouns ending in -e are feminine\.$/.test(text)) expect(v.gender, v.de).toBe('f');
      if (/always neuter/.test(text)) expect(v.gender, v.de).toBe('n');
    }
  });
});
