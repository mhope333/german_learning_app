import type { Gender, Level, TopicId, VocabItem, WordKind } from '../types';

interface Extra {
  ex?: [de: string, en: string];
  note?: string;
  level?: Level;
}

export function slug(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Small DSL that keeps the content files compact and readable.
 * IDs are derived from the German text (nouns: `sports-tor`, others: `sports-phrase-tor`) so that
 * "das Essen" and "essen" don't collide. Changing the German text changes the ID and resets that card.
 */
export function deck(topic: TopicId) {
  const make = (kind: WordKind, de: string, en: string, extra: Extra = {}, gender?: Gender, plural?: string): VocabItem => ({
    id: kind === 'noun' ? `${topic}-${slug(de)}` : `${topic}-${kind}-${slug(de)}`,
    de,
    en,
    topic,
    kind,
    level: extra.level ?? 'A1',
    ...(gender ? { gender } : {}),
    ...(plural ? { plural } : {}),
    ...(extra.ex ? { example: { de: extra.ex[0], en: extra.ex[1] } } : {}),
    ...(extra.note ? { note: extra.note } : {}),
  });
  return {
    /** `plural` is the full plural form, or '' if there is no common plural. */
    noun: (de: string, gender: Gender, plural: string, en: string, extra?: Extra) =>
      make('noun', de, en, extra, gender, plural || undefined),
    verb: (de: string, en: string, extra?: Extra) => make('verb', de, en, extra),
    adj: (de: string, en: string, extra?: Extra) => make('adj', de, en, extra),
    phrase: (de: string, en: string, extra?: Extra) => make('phrase', de, en, extra),
    other: (de: string, en: string, extra?: Extra) => make('other', de, en, extra),
  };
}
