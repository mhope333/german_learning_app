import { GENDER_NOUNS, VOCAB } from '../data/vocab';
import type { VocabItem } from '../types';

export interface GenderHint {
  text: string;
  /** True when the word breaks a pattern rather than following it. */
  exception?: boolean;
}

const WEEKDAYS = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const SEASONS = ['Frühling', 'Sommer', 'Herbst', 'Winter'];
const TIMES_OF_DAY = ['Morgen', 'Vormittag', 'Mittag', 'Nachmittag', 'Abend'];
const WEATHER = ['Regen', 'Schnee', 'Wind', 'Nebel', 'Sturm', 'Hagel', 'Frost', 'Donner', 'Blitz'];

const FEMININE_SUFFIXES = ['ung', 'heit', 'keit', 'schaft', 'tät', 'ion', 'ei', 'ie', 'ik'];
const NEUTER_SUFFIXES = ['chen', 'lein'];
const MASCULINE_SUFFIXES = ['ling', 'ismus'];

const ARTICLE = { m: 'der', f: 'die', n: 'das' } as const;

const nounWords = new Map(GENDER_NOUNS.map((v) => [v.de, v]));
const verbInfinitives = VOCAB.filter((v) => v.kind === 'verb' && /^[a-zäöü]+en$/.test(v.de)).map((v) => v.de);

const stripUmlaut = (s: string) => s.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');

/** Kollegin → Kollege, Schwägerin → Schwager: only when the masculine base word is in our vocab. */
function maleBase(word: string): VocabItem | undefined {
  if (!word.endsWith('in')) return undefined;
  const stem = word.slice(0, -2);
  for (const candidate of [stem, `${stem}e`, stripUmlaut(stem), `${stripUmlaut(stem)}e`]) {
    const base = nounWords.get(candidate);
    if (base?.gender === 'm') return base;
  }
  return undefined;
}

/**
 * A short, honest hint explaining a noun's gender, or undefined when no reliable pattern applies.
 * Suffix rules are only shown when the word actually follows them, so the hint is never misleading.
 */
export function genderHint(item: VocabItem): GenderHint | undefined {
  const g = item.gender;
  if (item.kind !== 'noun' || !g || g === 'pl') return undefined;
  const w = item.de;
  if (w.includes(' ')) return undefined;

  if (g === 'm') {
    if (WEEKDAYS.some((d) => w === d || w.endsWith(d.toLowerCase()) || w.endsWith(d))) return { text: 'Days of the week are masculine: der Montag, der Freitag.' };
    if (MONTHS.includes(w)) return { text: 'Months are masculine: der Januar, der Mai.' };
    if (SEASONS.includes(w)) return { text: 'Seasons are masculine: der Sommer, der Winter.' };
    if (TIMES_OF_DAY.includes(w)) return { text: 'Times of day are masculine (except die Nacht): der Morgen, der Abend.' };
    if (WEATHER.includes(w)) return { text: 'Most weather words are masculine: der Regen, der Schnee, der Wind.' };
  }

  const lower = w.toLowerCase();
  if (g === 'f') {
    const suffix = FEMININE_SUFFIXES.find((s) => lower.endsWith(s) && lower.length > s.length + 1 && !(s === 'ie' && lower.endsWith('iie')));
    if (suffix) return { text: `Nouns ending in -${suffix} are always feminine.` };
    const base = maleBase(w);
    if (base) return { text: `-in makes the female form, which is always feminine: der ${base.de} → die ${w}.` };
  }
  if (g === 'n') {
    const suffix = NEUTER_SUFFIXES.find((s) => lower.endsWith(s) && lower.length > s.length + 1);
    if (suffix) return { text: `-${suffix} makes things small (diminutive) and is always neuter.` };
  }
  if (g === 'm') {
    const suffix = MASCULINE_SUFFIXES.find((s) => lower.endsWith(s) && lower.length > s.length + 1);
    if (suffix) return { text: `Nouns ending in -${suffix} are masculine.` };
  }

  if (g === 'n') {
    if (/^Ge.+e$/.test(w)) return { text: 'Nouns shaped Ge…e are usually neuter: das Gemüse, das Gebäude.' };
    if (verbInfinitives.some((v) => lower === v || lower.endsWith(v))) return { text: 'Verbs used as nouns are always neuter: essen → das Essen.' };
  }

  // Compound nouns take the gender of their last part.
  for (const other of GENDER_NOUNS) {
    const tail = other.de;
    if (tail.length < 3 || tail.includes(' ') || other.gender !== g || w.length - tail.length < 3) continue;
    if (lower.endsWith(tail.toLowerCase())) {
      return { text: `Compound nouns take the gender of the last word: ${ARTICLE[g]} ${tail} → ${ARTICLE[g]} ${w}.` };
    }
  }

  if (lower.endsWith('e') && !lower.endsWith('ee') && !lower.endsWith('ie')) {
    if (g === 'f') return { text: 'Most nouns ending in -e are feminine.' };
    const text = `Exception: most nouns ending in -e are feminine, but it’s ${ARTICLE[g]} ${w}.`;
    return { text: g === 'm' ? `${text} Watch for male people in -e too: der Kollege, der Kunde.` : text, exception: true };
  }
  return undefined;
}
