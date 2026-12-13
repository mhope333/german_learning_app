export type Gender = 'm' | 'f' | 'n' | 'pl';
export type Level = 'A1' | 'A2';
export type WordKind = 'noun' | 'verb' | 'adj' | 'phrase' | 'other';

export type TopicId =
  | 'family'
  | 'food'
  | 'smalltalk'
  | 'sports'
  | 'work'
  | 'daily'
  | 'travel'
  | 'koeln';

export interface VocabItem {
  id: string;
  /** For nouns: the word without its article, e.g. "Mannschaft". */
  de: string;
  en: string;
  topic: TopicId;
  level: Level;
  kind: WordKind;
  gender?: Gender;
  plural?: string;
  example?: { de: string; en: string };
  note?: string;
}

export interface Topic {
  id: TopicId;
  name: string;
  nameDe: string;
  emoji: string;
  description: string;
}

/** A multiple-choice question. `answer` must be one of `options`. */
export interface Question {
  id: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation?: string;
}

export interface GrammarSet {
  id: string;
  name: string;
  emoji: string;
  description: string;
  questions: Question[];
}
