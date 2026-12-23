import { defineSet, ex, p, table, tip } from './define';

export const wordorder = defineSet(
  { id: 'wordorder', name: 'Word order', emoji: '🔀', level: 'A1', description: 'Verb second, verb last, and where everything else goes.' },
  {
    v2: {
      title: 'The verb comes second',
      blocks: [
        p('In a statement, the **conjugated verb is always in position 2**. Position 1 can be the subject, a time, an object… If it is not the subject, the subject moves to just **after** the verb.'),
        table(['Position 1', 'Verb (2)', 'Rest'], ['Ich', '**spiele**', 'morgen Golf.'], ['Morgen', '**spiele**', 'ich Golf.'], ['Golf', '**spiele**', 'ich morgen.']),
        tip('A position can hold several words: “**Am Wochenende** besuchen wir meine Eltern.”'),
      ],
    },
    questions: {
      title: 'Questions',
      blocks: [
        ex(['**Wo wohnst** du?', 'W-question: question word + verb + subject'], ['**Spielst** du Tennis?', 'yes/no question: verb first']),
      ],
    },
    bracket: {
      title: 'The verb bracket',
      blocks: [
        p('When a verb has two parts, the conjugated part goes in position 2 and the second part goes to the **end**, bracketing the rest of the sentence.'),
        table(['', 'Position 2', '…', 'End'], ['modal', 'Ich **möchte**', 'heute Abend ins Brauhaus', '**gehen**.'], ['Perfekt', 'Wir **haben**', 'gestern Fußball', '**gespielt**.'], ['separable verb', 'Ich **rufe**', 'dich morgen', '**an**.']),
      ],
    },
    subordinate: {
      title: 'weil, dass, wenn: the verb goes last',
      blocks: [
        p('Subordinating conjunctions such as **weil, dass, wenn, ob, als** send the conjugated verb to the **end** of their clause.'),
        ex(['Ich lerne Deutsch, weil meine Partnerin Deutsche **ist**.', 'because'], ['Ich weiß, dass du Fußball **magst**.', 'that']),
        p('If the subordinate clause comes first, it counts as position 1, so the main clause starts with its **verb**:'),
        ex(['Wenn es regnet, **spielen** wir nicht Golf.', 'If it rains, we won’t play golf.']),
        tip('**und, aber, oder, denn, sondern** don’t change the word order: “…, denn ich **habe** viel gearbeitet.” Memory hook: **ADUSO**.'),
      ],
    },
    tekamolo: {
      title: 'Time – manner – place',
      blocks: [
        p('In the middle of a sentence, the usual neutral order is **time → (cause) → manner → place** (“TeKaMoLo”).'),
        ex(['Ich fahre **morgen** **mit dem Zug** **nach Köln**.', 'time – manner – place']),
        tip('Other orders can be grammatical when you want to emphasise something. TeKaMoLo is the safe default.'),
      ],
    },
  },
  (w) => [
    w('v2', '“Tomorrow I play golf.”', 'Morgen spiele ich Golf.', ['Morgen ich spiele Golf.', 'Ich morgen spiele Golf.', 'Morgen ich Golf spiele.'],
      'In a declarative main clause, the conjugated verb is in position 2. If you start with “Morgen”, the subject comes after the verb.'),
    w('v2', '“At the weekend we’re visiting my parents.”', 'Am Wochenende besuchen wir meine Eltern.', ['Am Wochenende wir besuchen meine Eltern.', 'Am Wochenende meine Eltern wir besuchen.', 'Wir am Wochenende meine Eltern besuchen.']),
    w('subordinate', '“I’m learning German because my partner is German.”', 'Ich lerne Deutsch, weil meine Partnerin Deutsche ist.', ['Ich lerne Deutsch, weil meine Partnerin ist Deutsche.', 'Ich lerne Deutsch, weil ist meine Partnerin Deutsche.', 'Ich Deutsch lerne, weil meine Partnerin Deutsche ist.'],
      '“weil” sends the verb to the end of its clause.'),
    w('subordinate', '“I know that you like football.”', 'Ich weiß, dass du Fußball magst.', ['Ich weiß, dass du magst Fußball.', 'Ich weiß, dass magst du Fußball.', 'Ich weiß, du dass Fußball magst.'], '“dass” also sends the verb to the end.'),
    w('questions', 'Form a neutral yes/no question: “Do you play tennis?”', 'Spielst du Tennis?', ['Du spielst Tennis?', 'Tennis spielst du?', 'Du Tennis spielst?'], 'Neutral yes/no questions put the conjugated verb first. “Du spielst Tennis?” can also be grammatical as an echo or confirmation question, but that is not the form asked for here.'),
    w('bracket', '“I’ll call you tomorrow.” (anrufen)', 'Ich rufe dich morgen an.', ['Ich anrufe dich morgen.', 'Ich rufe an dich morgen.', 'Ich dich morgen anrufe.'], 'Separable verbs: the prefix goes to the end.'),
    w('bracket', '“We played football yesterday.”', 'Wir haben gestern Fußball gespielt.', ['Wir haben gespielt gestern Fußball.', 'Wir gestern haben Fußball gespielt.', 'Wir haben gestern gespielt Fußball.'], 'Perfekt: haben/sein in position 2, participle at the end.'),
    w('tekamolo', '“I’m going to Cologne by train tomorrow.” Choose the neutral time–manner–place order.', 'Ich fahre morgen mit dem Zug nach Köln.', ['Ich fahre nach Köln mit dem Zug morgen.', 'Ich fahre mit dem Zug nach Köln morgen.', 'Ich fahre nach Köln morgen mit dem Zug.'],
      'The usual neutral order here is time (morgen), manner (mit dem Zug), place/destination (nach Köln). Other orders can be grammatical with different emphasis. TeKaMoLo also includes cause/reason between time and manner.'),
    w('v2', '“Then we’ll go home.”', 'Dann gehen wir nach Hause.', ['Dann wir gehen nach Hause.', 'Dann wir nach Hause gehen.', 'Dann nach Hause wir gehen.']),
    w('bracket', '“I would like to go to the Brauhaus tonight.”', 'Ich möchte heute Abend ins Brauhaus gehen.', ['Ich möchte gehen heute Abend ins Brauhaus.', 'Ich möchte heute Abend gehen ins Brauhaus.', 'Ich heute Abend möchte ins Brauhaus gehen.']),
    w('subordinate', '“If it rains, we won’t play golf.”', 'Wenn es regnet, spielen wir nicht Golf.', ['Wenn es regnet, wir spielen nicht Golf.', 'Wenn regnet es, spielen wir nicht Golf.', 'Wenn es regnet, wir nicht Golf spielen.'], 'The wenn-clause takes position 1, so the main clause starts with the verb.'),
    w('subordinate', '“I’m tired because I worked a lot.” (denn)', 'Ich bin müde, denn ich habe viel gearbeitet.', ['Ich bin müde, denn ich viel gearbeitet habe.', 'Ich bin müde, denn habe ich viel gearbeitet.', 'Ich bin müde, denn ich habe gearbeitet viel.'], '“denn” does not change the word order (unlike “weil”).'),
    w('questions', '“Where do you live?”', 'Wo wohnst du?', ['Wo du wohnst?', 'Wo wohnen du?', 'Wo wohnt du?'], 'W-question: question word, then the conjugated verb, then the subject.'),
  ],
);
