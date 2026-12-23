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
  /** Grammar questions only: id of the GrammarRule that explains this question. */
  rule?: string;
}

/** Rule text may use **double asterisks** to mark bold (no HTML). */
export type RuleBlock =
  | { type: 'p'; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'examples'; items: [de: string, en: string][] }
  | { type: 'tip'; text: string }
  | { type: 'trap'; text: string };

export interface GrammarRule {
  /** Globally unique: `<setId>.<ruleKey>`. */
  id: string;
  title: string;
  blocks: RuleBlock[];
}

export interface GrammarSet {
  id: string;
  name: string;
  emoji: string;
  level: Level;
  description: string;
  rules: GrammarRule[];
  questions: Question[];
}

/** A typed fill-in-the-blank question. */
export interface FillQuestion {
  id: string;
  /** Contains exactly one "___". */
  sentence: string;
  /** Tells the learner what to put in, e.g. the base word or the case wanted. */
  hint: string;
  /** Accepted answers. The first one is shown as the correct answer. */
  answers: string[];
  translation?: string;
  explanation?: string;
  /** Grammar questions only: id of the GrammarRule that explains this question. */
  rule?: string;
}

export interface FillSet {
  /** A grammar set id, or "words" for vocabulary sentences. Progress is stored under `fill-<id>`. */
  id: string;
  kind: 'grammar' | 'vocab';
  level: Level;
  name: string;
  emoji: string;
  description: string;
  questions: FillQuestion[];
}

export type SceneGrade = 'great' | 'ok' | 'awkward';

export interface SceneLine {
  de: string;
  en: string;
  /** Speaker, when it isn't the scene's main partner. */
  who?: string;
}

export interface SceneChoice extends SceneLine {
  grade: SceneGrade;
  /** Why this reply lands the way it does. */
  feedback: string;
  /** What the other person says back, before the next turn. */
  reaction?: SceneLine;
}

export interface SceneTurn {
  /** What the other person says. */
  line: SceneLine;
  choices: SceneChoice[];
}

/** A short role-play. `{name}` in any text is replaced by the learner's name. */
export interface Scene {
  id: string;
  title: string;
  emoji: string;
  level: Level;
  description: string;
  /** English scene-setting shown before the first line. */
  setup: string;
  /** Who you are talking to, e.g. "Frau Becker (your partner’s mother)". */
  partner: string;
  turns: SceneTurn[];
}
