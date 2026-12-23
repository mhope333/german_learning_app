import { GRAMMAR_SETS, grammarSetById } from '../data/grammar';
import { SCENARIOS } from '../data/questions';
import { TOPICS, topicById } from '../data/topics';
import { ARTICLE, VOCAB, displayGerman, vocabByTopic } from '../data/vocab';
import type { Question, TopicId, VocabItem } from '../types';
import { shuffle, type Rng } from './random';

export interface QuizDef {
  id: string;
  kind: 'topic' | 'grammar';
  name: string;
  emoji: string;
  description: string;
}

export const QUIZZES: QuizDef[] = [
  ...TOPICS.map((t) => ({ id: `topic-${t.id}`, kind: 'topic' as const, name: t.name, emoji: t.emoji, description: t.description })),
  ...GRAMMAR_SETS.map((g) => ({ id: `grammar-${g.id}`, kind: 'grammar' as const, name: g.name, emoji: g.emoji, description: g.description })),
];

export const quizById = (id: string) => QUIZZES.find((q) => q.id === id);

export const QUIZ_LENGTH = 10;
const MAX_SCENARIOS = 4;

function distractors(item: VocabItem, field: (v: VocabItem) => string, rng: Rng): string[] {
  const answer = field(item);
  const seen = new Set([answer]);
  const out: string[] = [];
  // Prefer same topic + same kind so wrong answers are plausible, then widen.
  const pools = [
    VOCAB.filter((v) => v.topic === item.topic && v.kind === item.kind),
    VOCAB.filter((v) => v.topic === item.topic),
    VOCAB.filter((v) => v.kind === item.kind),
  ];
  for (const pool of pools) {
    for (const v of shuffle(pool, rng)) {
      const text = field(v);
      if (out.length >= 3) return out;
      if (!seen.has(text)) {
        seen.add(text);
        out.push(text);
      }
    }
  }
  return out;
}

export function vocabQuestion(item: VocabItem, type: 'de-en' | 'en-de' | 'gender', rng: Rng): Question {
  if (type === 'gender' && item.gender && item.gender !== 'pl') {
    const answer = ARTICLE[item.gender];
    return {
      id: `gen-${item.id}`,
      prompt: `Which article? ___ ${item.de} (${item.en})`,
      options: ['der', 'die', 'das'],
      answer,
      explanation: item.note ?? `${answer} ${item.de}${item.plural ? `, plural: die ${item.plural}` : ''}`,
    };
  }
  if (type === 'en-de') {
    const answer = displayGerman(item);
    return {
      id: `ende-${item.id}`,
      prompt: `How do you say “${item.en}” in German?`,
      options: [answer, ...distractors(item, displayGerman, rng)],
      answer,
      explanation: item.note ?? item.example?.de,
    };
  }
  return {
    id: `deen-${item.id}`,
    prompt: `What does “${displayGerman(item)}” mean?`,
    options: [item.en, ...distractors(item, (v) => v.en, rng)],
    answer: item.en,
    explanation: item.note ?? (item.example ? `${item.example.de} = ${item.example.en}` : undefined),
  };
}

export function withShuffledOptions(q: Question, rng: Rng): Question {
  // Keep der/die/das in a fixed order so muscle memory works.
  const fixed = q.options.length === 3 && q.options.every((o) => o === 'der' || o === 'die' || o === 'das');
  return { ...q, options: fixed ? ['der', 'die', 'das'] : shuffle(q.options, rng) };
}

export function buildQuiz(quizId: string, rng: Rng = Math.random, length = QUIZ_LENGTH): Question[] {
  let questions: Question[];
  if (quizId.startsWith('grammar-')) {
    const set = grammarSetById(quizId.slice('grammar-'.length));
    if (!set) throw new Error(`Unknown quiz ${quizId}`);
    questions = shuffle(set.questions, rng).slice(0, length);
  } else {
    const topic = quizId.slice('topic-'.length) as TopicId;
    if (!topicById(topic)) throw new Error(`Unknown quiz ${quizId}`);
    const scenarios = shuffle(SCENARIOS[topic], rng).slice(0, MAX_SCENARIOS);
    const items = shuffle(vocabByTopic(topic), rng).slice(0, length - scenarios.length);
    const generated = items.map((item) => {
      const r = rng();
      const type = item.gender && item.gender !== 'pl' && r < 0.25 ? 'gender' : r < 0.65 ? 'de-en' : 'en-de';
      return vocabQuestion(item, type, rng);
    });
    questions = shuffle([...scenarios, ...generated], rng);
  }
  return questions.map((q) => withShuffledOptions(q, rng));
}
