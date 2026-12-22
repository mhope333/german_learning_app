import { defineSet, ex, p, table, tip, trap } from './define';

export const present = defineSet(
  { id: 'present', name: 'Present tense verbs', emoji: '🔤', level: 'A1', description: 'Conjugation, including the sneaky vowel-change verbs.' },
  {
    endings: {
      title: 'Regular endings',
      blocks: [
        p('Take the infinitive, remove **-en** to get the stem (spiel-en), then add the ending:'),
        table(['Person', 'Ending', 'spielen'], ['ich', '-e', 'spiel**e**'], ['du', '-st', 'spiel**st**'], ['er / sie / es / man', '-t', 'spiel**t**'], ['wir', '-en', 'spiel**en**'], ['ihr', '-t', 'spiel**t**'], ['sie / Sie', '-en', 'spiel**en**']),
        tip('wir, sie (they) and Sie (formal you) always look like the infinitive: wir spielen, Sie spielen.'),
      ],
    },
    stem: {
      title: 'Stems ending in -t/-d or an s-sound',
      blocks: [
        p('If the stem ends in **-t** or **-d**, add an extra **-e-** before -st and -t so you can pronounce it:'),
        ex(['du arbeit**e**st, er arbeit**e**t, ihr arbeit**e**t', 'arbeiten (to work)'], ['du find**e**st, er find**e**t', 'finden (to find)']),
        p('If the stem ends in **-s, -ß, -z** or **-x**, the du-form only adds **-t**:'),
        ex(['du heißt', 'heißen (to be called)'], ['du tanzt', 'tanzen (to dance)'], ['du isst', 'essen (to eat)']),
      ],
    },
    vowel: {
      title: 'Vowel-change verbs',
      blocks: [
        p('Some irregular verbs change their stem vowel, but **only for du and er/sie/es**.'),
        table(['Change', 'Verb', 'du', 'er / sie / es'], ['a → ä', 'fahren', 'f**ä**hrst', 'f**ä**hrt'], ['a → ä', 'schlafen', 'schl**ä**fst', 'schl**ä**ft'], ['au → äu', 'laufen', 'l**äu**fst', 'l**äu**ft'], ['e → i', 'sprechen', 'spr**i**chst', 'spr**i**cht'], ['e → i', 'essen', '**i**sst', '**i**sst'], ['e → i', 'nehmen', 'n**imm**st', 'n**imm**t'], ['e → i', 'geben', 'g**i**bst', 'g**i**bt'], ['e → ie', 'lesen', 'l**ie**st', 'l**ie**st'], ['e → ie', 'sehen', 's**ie**hst', 's**ie**ht']),
        trap('ich, wir, ihr and sie/Sie never change: **ich fahre**, **ihr fahrt**, **wir sprechen**.'),
      ],
    },
    irregular: {
      title: 'sein, haben, wissen, werden',
      blocks: [
        p('These are irregular and very common. Learn them by heart:'),
        table(['', 'sein', 'haben', 'wissen', 'werden'], ['ich', 'bin', 'habe', 'weiß', 'werde'], ['du', 'bist', 'hast', 'weißt', 'wirst'], ['er / sie / es', 'ist', 'hat', 'weiß', 'wird'], ['wir', 'sind', 'haben', 'wissen', 'werden'], ['ihr', 'seid', 'habt', 'wisst', 'werdet'], ['sie / Sie', 'sind', 'haben', 'wissen', 'werden']),
        trap('**ihr seid** (you are) is not **seit** (since).'),
      ],
    },
  },
  (q) => [
    q('endings', 'Du ___ gern Tennis. (spielen)', 'spielst', ['spielt', 'spiele', 'spielen'], 'du → -st'),
    q('vowel', 'Er ___ nach Köln. (fahren)', 'fährt', ['fahrt', 'fährst', 'fahren'], 'fahren changes a → ä for du and er/sie/es.'),
    q('irregular', 'Ich ___ Engländer. (sein)', 'bin', ['bist', 'ist', 'sind']),
    q('irregular', 'Ihr ___ sehr nett. (sein)', 'seid', ['sind', 'seit', 'ist'], 'ihr seid (not “seit”, which means “since”).'),
    q('vowel', 'Sie (she) ___ ein Buch. (lesen)', 'liest', ['lest', 'lesst', 'lesen'], 'lesen changes e → ie: du liest, sie liest.'),
    q('vowel', 'Du ___ zu viel Kuchen! (essen)', 'isst', ['esst', 'esse', 'isse'], 'essen changes e → i: du isst, er isst.'),
    q('vowel', 'Mein Schwiegervater ___ kein Englisch. (sprechen)', 'spricht', ['sprecht', 'sprechst', 'sprechen'], 'sprechen: e → i.'),
    q('endings', 'Was ___ du am Wochenende? (machen)', 'machst', ['macht', 'mache', 'machen']),
    q('stem', 'Er ___ im Büro. (arbeiten)', 'arbeitet', ['arbeit', 'arbeitst', 'arbeiten'], 'Stems ending in -t add an extra -e-: er arbeitet.'),
    q('irregular', 'Ich ___ es nicht. (wissen)', 'weiß', ['wisse', 'weißt', 'wissen'], 'wissen is irregular: ich weiß, du weißt, er weiß.'),
    q('vowel', '___ du noch ein Stück? (nehmen)', 'Nimmst', ['Nehmst', 'Nimmt', 'Nehmt'], 'nehmen: du nimmst, er nimmt.'),
    q('irregular', 'Wir ___ Hunger. (haben)', 'haben', ['habt', 'hat', 'hast']),
    q('vowel', 'Du ___ zu lange! (schlafen)', 'schläfst', ['schlafst', 'schläft', 'schlaft'], 'schlafen: a → ä for du/er.'),
    q('endings', 'Ihr ___ Deutsch. (lernen)', 'lernt', ['lernst', 'lernen', 'lerne'], 'ihr → -t: ihr lernt.'),
    q('stem', 'Wie ___ du? (heißen)', 'heißt', ['heißst', 'heiße', 'heißen'], 'The stem ends in -ß, so du only adds -t: du heißt.'),
    q('stem', 'Wie ___ du das Essen? (finden)', 'findest', ['findst', 'findet', 'finde'], 'Stems ending in -d add an extra -e-: du findest.'),
    q('irregular', 'Er ___ nächstes Jahr 30. (werden)', 'wird', ['werdet', 'wirst', 'werdt'], 'werden: ich werde, du wirst, er wird.'),
    q('endings', 'Woher ___ Sie? (kommen)', 'kommen', ['kommt', 'kommst', 'komme'], 'Formal Sie takes the same form as the infinitive: Sie kommen.'),
  ],
);
