import { DDD, defineSet, ex, p, table, tip, trap } from './define';

export const articles = defineSet(
  { id: 'articles', name: 'Der, die, das: the patterns', emoji: '🎨', level: 'A1', description: 'Endings and meanings that give away the gender of a noun.' },
  {
    basics: {
      title: 'Every noun has a gender',
      blocks: [
        p('Every German noun is **masculine**, **feminine** or **neuter**. The gender decides the article. In the plural, the nominative article is always **die**.'),
        table(['', 'the', 'a / an', 'not a'], ['masculine', '**der** Ball', '**ein** Ball', '**kein** Ball'], ['feminine', '**die** Tasse', '**eine** Tasse', '**keine** Tasse'], ['neuter', '**das** Bier', '**ein** Bier', '**kein** Bier'], ['plural', '**die** Bälle', '(no article) Bälle', '**keine** Bälle']),
        tip('Always learn a noun together with its article and plural: **der Ball, die Bälle**. This app colours them: blue = der, red = die, green = das.'),
        trap('Grammatical gender is not always the same as natural gender: **das Mädchen** (the girl) is neuter.'),
      ],
    },
    feminine: {
      title: 'Feminine patterns (die)',
      blocks: [
        p('Nouns formed with these suffixes are **feminine**:'),
        table(['Suffix', 'Example'], ['-ung', 'die Zeitung, die Wohnung'], ['-heit / -keit', 'die Gesundheit, die Möglichkeit'], ['-schaft', 'die Mannschaft, die Freundschaft'], ['-tät', 'die Universität'], ['-ion', 'die Information'], ['-ei', 'die Bäckerei, die Polizei'], ['-ik', 'die Musik, die Informatik'], ['-ie', 'die Familie, die Biologie'], ['-in (women)', 'die Lehrerin, die Partnerin']),
        p('Most nouns ending in an unstressed **-e** are feminine too: die Tasse, die Straße, die Woche.'),
        trap('These are suffixes, not just letters. **das Ei**, **der Sprung** and **das Stadion** only look like they fit. With -e there are real exceptions: **der Name**, **der Käse**, **das Ende**, and male people such as **der Kollege**.'),
      ],
    },
    masculine: {
      title: 'Masculine patterns (der)',
      blocks: [
        table(['Pattern', 'Example'], ['days, months, seasons', 'der Montag, der Mai, der Sommer'], ['times of day', 'der Morgen, der Abend (but die Nacht)'], ['most weather words', 'der Regen, der Schnee, der Wind'], ['-ling', 'der Frühling, der Liebling'], ['-ismus', 'der Tourismus'], ['male people', 'der Vater, der Spieler, der Lehrer']),
        tip('Nouns for people made from verbs with **-er** are masculine: spielen → **der Spieler**, lehren → **der Lehrer**. The female form adds -in: die Spielerin.'),
        trap('Plenty of other nouns end in -er and are not masculine: **die Butter**, **das Wasser**, **das Zimmer**.'),
      ],
    },
    neuter: {
      title: 'Neuter patterns (das)',
      blocks: [
        table(['Pattern', 'Example'], ['diminutives -chen / -lein', 'das Mädchen, das Brötchen, das Fräulein'], ['verbs used as nouns', 'essen → das Essen, rauchen → das Rauchen'], ['many loanwords in -um', 'das Studium, das Museum, das Zentrum'], ['many nouns in -ment', 'das Dokument, das Instrument'], ['many Ge-…-e nouns', 'das Gemüse, das Gebäude']),
        trap('**der Kuchen** ends in -chen but it is not a diminutive, so it stays masculine. Not every -um word is neuter either: **der Irrtum**.'),
      ],
    },
    compounds: {
      title: 'Compound nouns',
      blocks: [
        p('A compound noun takes the gender (and plural) of its **last** part.'),
        ex(['der Fußball + das Spiel → **das** Fußballspiel', 'football match'], ['die Hand + der Schuh → **der** Handschuh', 'glove'], ['das Haus + die Tür → **die** Haustür', 'front door'], ['die Speise + die Karte → **die** Speisekarte', 'menu']),
      ],
    },
  },
  (a) => [
    a('feminine', '___ Zeitung (newspaper)', 'die', DDD('die'), 'Nouns formed with the suffix -ung are feminine. Not every word ending in these letters has that suffix: der Sprung.'),
    a('neuter', '___ Mädchen (girl)', 'das', DDD('das'), 'Diminutives formed with -chen or -lein are neuter, even “girl”! Compare der Kuchen, which is not a diminutive.'),
    a('feminine', '___ Freundschaft (friendship)', 'die', DDD('die'), 'Nouns formed with the suffix -schaft are feminine.'),
    a('feminine', '___ Gesundheit (health)', 'die', DDD('die'), 'Nouns formed with the suffixes -heit and -keit are feminine.'),
    a('feminine', '___ Information', 'die', DDD('die'), '-ion is (almost) always feminine.'),
    a('feminine', '___ Universität', 'die', DDD('die'), '-tät is always feminine.'),
    a('masculine', '___ Montag', 'der', DDD('der'), 'Days, months and seasons are masculine.'),
    a('masculine', '___ Herbst (autumn)', 'der', DDD('der'), 'Seasons are masculine.'),
    a('feminine', '___ Bäckerei (bakery)', 'die', DDD('die'), '-ei is feminine.'),
    a('masculine', '___ Lehrer (teacher)', 'der', DDD('der'), 'Lehrer is the masculine form; the feminine form is die Lehrerin.'),
    a('neuter', '___ Studium', 'das', DDD('das'), 'Many loanwords ending in -um are neuter, including das Studium. This is not a rule for every word: der Irrtum.'),
    a('feminine', '___ Möglichkeit (possibility)', 'die', DDD('die'), '-keit is always feminine.'),
    a('masculine', '___ Frühling (spring)', 'der', DDD('der'), '-ling is masculine (and seasons are masculine).'),
    a('basics', 'Which definite article is used for all plural nouns in the nominative?', 'die', DDD('die'), 'The nominative plural definite article is “die”, regardless of the singular gender.'),
    a('compounds', '___ Fußballspiel (football match)', 'das', DDD('das'), 'Compound nouns take the gender of the LAST part: das Spiel.'),
    a('neuter', '___ Essen (food, meal)', 'das', DDD('das'), 'Verbs used as nouns are neuter: essen → das Essen.'),
    a('compounds', '___ Handschuh (glove)', 'der', DDD('der'), 'The last part decides: der Schuh → der Handschuh.'),
    a('feminine', '___ Kollegin (female colleague)', 'die', DDD('die'), 'The -in ending makes the female form, which is feminine: der Kollege → die Kollegin.'),
    a('basics', 'Which is the indefinite article for “das Auto”?', 'ein', ['eine', 'einen', 'einer'], 'Neuter nouns use “ein” in the nominative and accusative: ein Auto.'),
    a('masculine', '___ Regen (rain)', 'der', DDD('der'), 'Most weather words are masculine: der Regen, der Schnee, der Wind. Exceptions: das Wetter, das Gewitter.'),
  ],
);
