import type { FillQuestion, FillSet, VocabItem } from '../../types';
import { VOCAB } from '../vocab';

const wordPattern = (word: string) => new RegExp(`(?<!\\p{L})${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'gu');

const lettersHint = (meaning: string, answer: string) => `${meaning} · starts with ${answer[0]} · ${answer.length} letters`;

function fromVocab(item: VocabItem): FillQuestion | undefined {
  const example = item.example;
  if (!example || item.de.includes(' ') || item.de.length < 3) return undefined;
  const matches = example.de.match(wordPattern(item.de));
  if (matches?.length !== 1) return undefined;
  return {
    id: `words-${item.id}`,
    sentence: example.de.replace(wordPattern(item.de), '___'),
    hint: lettersHint(item.en, item.de),
    answers: [item.de],
    translation: example.en,
  };
}

let n = 0;
const w = (sentence: string, answer: string, meaning: string, translation: string): FillQuestion => ({
  id: `words-extra-${++n}`,
  sentence,
  hint: lettersHint(meaning, answer),
  answers: [answer],
  translation,
});

const EXTRA: FillQuestion[] = [
  w('Der ___ pfeift das Spiel an.', 'Schiedsrichter', 'referee', 'The referee starts the match.'),
  w('Der Torwart hat den ___ gehalten.', 'Elfmeter', 'penalty (kick)', 'The goalkeeper saved the penalty.'),
  w('Am Samstag gehen wir ins ___.', 'Brauhaus', 'brewhouse', 'On Saturday we are going to the brewhouse.'),
  w('Zum Frühstück esse ich ein ___ mit Käse.', 'Brötchen', 'bread roll', 'For breakfast I eat a bread roll with cheese.'),
  w('Können wir bitte die ___ haben?', 'Rechnung', 'bill, check', 'Could we have the bill, please?'),
  w('Die Eltern meines Partners sind meine ___.', 'Schwiegereltern', 'parents-in-law', 'My partner’s parents are my parents-in-law.'),
  w('Am Sonntag gehen wir ins ___.', 'Stadion', 'stadium', 'On Sunday we are going to the stadium.'),
  w('Mein Onkel hat Geburtstag. Ich kaufe ein ___.', 'Geschenk', 'present, gift', 'It is my uncle’s birthday. I am buying a present.'),
  w('Im Winter ist es sehr ___.', 'kalt', 'cold', 'In winter it is very cold.'),
  w('Das Essen war sehr ___, danke!', 'lecker', 'tasty, delicious', 'The food was delicious, thank you!'),
  w('Ich ___ jeden Tag im Homeoffice.', 'arbeite', 'to work (ich)', 'I work from home every day.'),
];

/** Vocabulary shown in a sentence, typed from memory. */
export const FILL_WORDS: FillSet = {
  id: 'words',
  kind: 'vocab',
  level: 'A1',
  name: 'Words in sentences',
  emoji: '🧱',
  description: 'Type the missing vocabulary word. Near-misses get a second try.',
  questions: [...VOCAB.map(fromVocab).filter((q): q is FillQuestion => q !== undefined), ...EXTRA],
};
