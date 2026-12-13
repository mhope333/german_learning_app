import type { TopicId, VocabItem } from '../types';
import { daily } from './vocab-daily';
import { family } from './vocab-family';
import { food } from './vocab-food';
import { koeln } from './vocab-koeln';
import { smalltalk } from './vocab-smalltalk';
import { sports } from './vocab-sports';
import { travel } from './vocab-travel';
import { work } from './vocab-work';

export const VOCAB: VocabItem[] = [...family, ...food, ...smalltalk, ...sports, ...work, ...daily, ...travel, ...koeln];

export const vocabById = new Map(VOCAB.map((v) => [v.id, v]));

export const vocabByTopic = (topic: TopicId) => VOCAB.filter((v) => v.topic === topic);

/** Nouns with a singular gender: these feed the der/die/das blitz. */
export const GENDER_NOUNS = VOCAB.filter((v) => v.kind === 'noun' && v.gender && v.gender !== 'pl');

export const ARTICLE = { m: 'der', f: 'die', n: 'das', pl: 'die' } as const;

/** "die Mannschaft", "die Eltern (pl.)" or the bare word for non-nouns. */
export function displayGerman(v: VocabItem): string {
  if (v.kind !== 'noun' || !v.gender) return v.de;
  return `${ARTICLE[v.gender]} ${v.de}${v.gender === 'pl' ? ' (pl.)' : ''}`;
}
