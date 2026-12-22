import { defineSet, ex, p, table, tip, trap } from './define';

export const plurals = defineSet(
  { id: 'plurals', name: 'Noun plurals', emoji: '👯', level: 'A1', description: 'One Tag, two Tage: the five ways German makes plurals.' },
  {
    basics: {
      title: 'Five plural patterns',
      blocks: [
        p('German has several plural endings, sometimes with an umlaut (a → ä, o → ö, u → ü, au → äu). The plural article is always **die** in the nominative.'),
        table(['Pattern', 'Singular', 'Plural'], ['-e', 'der Tag', 'die Tag**e**'], ['¨-e', 'die Hand', 'die H**ä**nd**e**'], ['-er / ¨-er', 'das Kind', 'die Kind**er**'], ['-(e)n', 'die Frau', 'die Frau**en**'], ['-s', 'das Auto', 'die Auto**s**'], ['no ending / ¨', 'der Lehrer', 'die Lehrer']),
        tip('Dictionaries write the plural in short form: **der Tag, -e** and **die Hand, ¨-e**. In this app, the word lists show the full plural.'),
      ],
    },
    feminine: {
      title: 'Feminine nouns: usually -(e)n',
      blocks: [
        p('Most feminine nouns add **-n** (if they end in -e) or **-en**. They never take an umlaut with this ending.'),
        ex(['die Tasse → die Tasse**n**', 'cups'], ['die Zeitung → die Zeitung**en**', 'newspapers'], ['die Lehrerin → die Lehrerin**nen**', 'female teachers (double n!)']),
        trap('A few common feminine nouns take **¨-e** instead: die Hand → H**ä**nde, die Stadt → St**ä**dte, die Nacht → N**ä**chte, die Wurst → W**ü**rste. Mutter and Tochter only add an umlaut: M**ü**tter, T**ö**chter.'),
      ],
    },
    mascneut: {
      title: 'Masculine and neuter nouns',
      blocks: [
        p('Masculine and neuter nouns ending in **-er, -el, -en** usually add nothing, sometimes with an umlaut:'),
        ex(['der Lehrer → die Lehrer', 'teachers'], ['das Zimmer → die Zimmer', 'rooms'], ['der Vater → die V**ä**ter', 'fathers'], ['der Garten → die G**ä**rten', 'gardens']),
        p('Many short masculine nouns add **-e**, often with an umlaut. Many short neuter nouns add **-er** with an umlaut where possible, or **-e**:'),
        table(['masculine', 'neuter'], ['der Tag → die Tag**e**', 'das Kind → die Kind**er**'], ['der Zug → die Z**ü**g**e**', 'das Buch → die B**ü**ch**er**'], ['der Ball → die B**ä**ll**e**', 'das Glas → die Gl**ä**s**er**'], ['der Freund → die Freund**e**', 'das Spiel → die Spiel**e**']),
        tip('These are tendencies, not rules. Learn each plural with the noun.'),
      ],
    },
    s: {
      title: 'The -s plural',
      blocks: [
        p('**-s** is used for nouns ending in a vowel other than unstressed -e, for many English and French loanwords, and for abbreviations.'),
        ex(['das Auto → die Autos', 'cars'], ['die Oma → die Omas', 'grannies'], ['das Handy → die Handys', 'mobile phones'], ['das Team → die Teams', 'teams'], ['das Hotel → die Hotels', 'hotels']),
        trap('No apostrophe, and no English -ies: **die Handys**, **die Hobbys**.'),
      ],
    },
    dative: {
      title: 'Dative plural: add -n',
      blocks: [
        p('In the **dative plural**, the noun gets an extra **-n**, unless the plural already ends in -n or -s.'),
        ex(['mit meinen Freunde**n**', 'with my friends'], ['bei den Kinder**n**', 'with the children'], ['mit den Autos', 'with the cars (no extra -n after -s)'], ['mit den Tassen', 'with the cups (already ends in -n)']),
      ],
    },
  },
  (q) => [
    q('mascneut', 'Plural: das Kind → die ___', 'Kinder', ['Kinds', 'Kinde', 'Kindern'], 'Short neuter nouns often add -er: die Kinder. “Kindern” is the dative plural.'),
    q('feminine', 'Plural: die Zeitung → die ___', 'Zeitungen', ['Zeitunge', 'Zeitungs', 'Zeitünge'], 'Feminine nouns usually add -en: die Zeitungen.'),
    q('s', 'Plural: das Auto → die ___', 'Autos', ['Autoen', 'Auten', 'Autoe'], 'Nouns ending in a vowel other than -e usually add -s.'),
    q('mascneut', 'Plural: der Lehrer → die ___', 'Lehrer', ['Lehrers', 'Lehreren', 'Lehrern'], 'Masculine nouns in -er usually add nothing: ein Lehrer, zwei Lehrer.'),
    q('feminine', 'Plural: die Lehrerin → die ___', 'Lehrerinnen', ['Lehrerinen', 'Lehrerins', 'Lehrerinne'], '-in doubles the n before -en: die Lehrerinnen.'),
    q('mascneut', 'Plural: das Buch → die ___', 'Bücher', ['Buche', 'Buchs', 'Büchen'], 'das Buch → die Bücher: -er with an umlaut.'),
    q('mascneut', 'Plural: der Zug → die ___', 'Züge', ['Zuge', 'Zügen', 'Zugs'], 'Many short masculine nouns add ¨-e: der Zug → die Züge.'),
    q('feminine', 'Plural: die Hand → die ___', 'Hände', ['Handen', 'Hands', 'Hander'], 'die Hand is one of the feminine exceptions with ¨-e: die Hände.'),
    q('s', 'Plural: das Handy → die ___', 'Handys', ['Handies', 'Handyen', 'Händy'], 'Loanwords in -y add -s, never -ies: die Handys.'),
    q('mascneut', 'Plural: der Vater → die ___', 'Väter', ['Vaters', 'Vatern', 'Vätere'], 'Nouns in -er add no ending, but some take an umlaut: die Väter.'),
    q('basics', '___ Tassen sind im Schrank.', 'Die', ['Der', 'Das', 'Den'], 'Every plural noun takes “die” in the nominative.'),
    q('dative', 'Ich spiele mit meinen ___ Fußball. (Freund)', 'Freunden', ['Freunde', 'Freund', 'Freundes'], 'mit + dative plural: the noun adds -n → mit meinen Freunden.'),
    q('dative', 'Wir fahren mit den ___ nach Köln. (Auto)', 'Autos', ['Autoen', 'Autosen', 'Auto'], 'Plurals ending in -s do not add the dative -n: mit den Autos.'),
    q('feminine', 'Plural: die Tasse → die ___', 'Tassen', ['Tasses', 'Tässe', 'Tassn'], 'Feminine nouns ending in -e add -n: die Tassen.'),
    q('mascneut', 'Plural: das Glas → die ___', 'Gläser', ['Glase', 'Glasen', 'Glass'], 'das Glas → die Gläser: -er with an umlaut.'),
    q('s', 'Plural: das Team → die ___', 'Teams', ['Teamen', 'Teame', 'Teamer'], 'English loanwords usually add -s.'),
    q('mascneut', 'Plural: der Tag → die ___', 'Tage', ['Täge', 'Tagen', 'Tager'], 'der Tag → die Tage (no umlaut). “Tagen” is the dative plural: an zwei Tagen.'),
  ],
);
