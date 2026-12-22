import { defineSet, ex, p, table, tip, trap } from './define';

export const comparatives = defineSet(
  { id: 'comparatives', name: 'Comparatives & superlatives', emoji: '🥇', level: 'A2', description: 'schneller, am schnellsten, besser als: comparing things.' },
  {
    forms: {
      title: 'Adding -er and am -sten',
      blocks: [
        p('Comparative: add **-er**. Superlative: **am** + adjective + **-sten**. Unlike English, German never uses “more” or “most” with an adjective.'),
        table(['Adjective', 'Comparative', 'Superlative'], ['schnell', 'schnell**er**', 'am schnell**sten**'], ['klein', 'klein**er**', 'am klein**sten**'], ['alt', '**ä**lt**er**', 'am **ä**lt**esten**'], ['jung', 'j**ü**ng**er**', 'am j**ü**ng**sten**'], ['groß', 'gr**ö**ß**er**', 'am gr**ö**ß**ten**'], ['warm', 'w**ä**rm**er**', 'am w**ä**rm**sten**'], ['lang', 'l**ä**ng**er**', 'am l**ä**ng**sten**'], ['teuer', 'teu**rer**', 'am teuer**sten**']),
        tip('Many short adjectives with a, o or u take an umlaut: alt → älter, groß → größer, jung → jünger.'),
        p('Adjectives ending in **-t, -d, -s, -ß, -z** add **-esten**: am ält**esten**, am heiß**esten**. groß is an exception: am größten.'),
      ],
    },
    irregular: {
      title: 'Irregular forms',
      blocks: [
        table(['Base', 'Comparative', 'Superlative'], ['gut', '**besser**', 'am **besten**'], ['viel', '**mehr**', 'am **meisten**'], ['gern', '**lieber**', 'am **liebsten**'], ['hoch', '**höher**', 'am **höchsten**'], ['nah', '**näher**', 'am **nächsten**']),
        ex(['Ich spiele gern Golf, aber **lieber** Tennis.', 'I like golf, but I prefer tennis.'], ['Am **liebsten** trinke ich Kölsch.', 'Most of all, I like drinking Kölsch.']),
      ],
    },
    comparing: {
      title: 'als and wie',
      blocks: [
        ex(['Köln ist größer **als** Bonn.', 'comparative + als = than'], ['Ich bin **so** groß **wie** mein Bruder.', 'so … wie = as … as'], ['Bonn ist **nicht so** groß **wie** Köln.', 'not as … as']),
        trap('In standard German, use **als** after a comparative: größer **als**. “größer wie” is heard in casual speech, but it is not standard.'),
      ],
    },
    noun: {
      title: 'Before a noun',
      blocks: [
        p('Before a noun, comparatives and superlatives take the normal **adjective endings**, and the superlative uses an article instead of “am”.'),
        ex(['der **beste** Spieler', 'the best player'], ['die **schönste** Stadt', 'the most beautiful city'], ['ein **größeres** Haus', 'a bigger house']),
        tip('**am besten** is only used without a noun: “Er spielt **am besten**.”'),
      ],
    },
  },
  (q) => [
    q('forms', 'Köln ist ___ als Bonn. (groß)', 'größer', ['großer', 'größter', 'mehr groß'], 'groß → größer (with umlaut). German never says “mehr groß”.'),
    q('forms', 'Mein Bruder ist ___ als ich. (alt)', 'älter', ['alter', 'ältest', 'mehr alt'], 'alt → älter.'),
    q('irregular', 'Ich spiele gern Golf, aber ich spiele ___ Tennis. (gern, comparative)', 'lieber', ['gerner', 'mehr gern', 'liebster'], 'gern → lieber → am liebsten.'),
    q('irregular', 'Der FC spielt heute ___ als letzte Woche. (gut)', 'besser', ['guter', 'güter', 'mehr gut'], 'gut → besser → am besten.'),
    q('comparing', 'Ich bin so groß ___ mein Bruder.', 'wie', ['als', 'wenn', 'dann'], 'so … wie = as … as.'),
    q('comparing', 'Bonn ist kleiner ___ Köln.', 'als', ['wie', 'dann', 'so'], 'After a comparative, standard German uses “als”.'),
    q('irregular', 'Was trinkst du am ___ ? (gern, superlative)', 'liebsten', ['gernsten', 'meisten gern', 'liebstens'], 'gern → lieber → am liebsten.'),
    q('noun', 'Wer ist der ___ Spieler im Team? (gut, superlative)', 'beste', ['besten', 'bester', 'am besten'], 'Before a noun: der beste Spieler (nominative after der → -e).'),
    q('forms', 'Im Sommer ist es ___ als im Winter. (warm)', 'wärmer', ['warmer', 'wärmster', 'mehr warm'], 'warm → wärmer.'),
    q('noun', 'Der Dom ist ___ Kirche in Köln. (berühmt, superlative)', 'die berühmteste', ['die berühmtste', 'am berühmtesten', 'die berühmtere'], 'berühmt ends in -t, so it adds -este; before the noun “Kirche” you need the article: die berühmteste Kirche.'),
    q('irregular', 'Ich habe ___ Zeit als du. (viel)', 'mehr', ['vieler', 'mehrere', 'meister'], 'viel → mehr → am meisten. “mehr” never takes an ending.'),
    q('forms', 'Am Wochenende schlafe ich am ___ . (lang, superlative)', 'längsten', ['langsten', 'längstens', 'längster'], 'lang → länger → am längsten.'),
    q('forms', 'Welches Auto ist ___ ? (teuer, comparative)', 'teurer', ['teuerer', 'mehr teuer', 'teuerster'], 'Adjectives in -er drop the e before adding -er: teuer → teurer.'),
    q('noun', 'Wir haben ein ___ Haus als ihr. (groß)', 'größeres', ['größer', 'größere', 'großeres'], 'Before a noun the comparative gets an adjective ending: ein größeres Haus (das Haus → -es).'),
  ],
);
