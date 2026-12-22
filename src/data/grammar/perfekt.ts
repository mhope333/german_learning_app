import { defineSet, ex, p, table, tip, trap } from './define';

export const perfekt = defineSet(
  { id: 'perfekt', name: 'Perfekt (past tense)', emoji: '⏪', level: 'A1', description: 'haben or sein + past participle: how Germans talk about the past.' },
  {
    structure: {
      title: 'How the Perfekt works',
      blocks: [
        p('In conversation, Germans use the **Perfekt** for most past events. Use **haben** or **sein**, conjugated, in position 2, and put the **past participle** at the end.'),
        ex(['Ich **habe** gestern Golf **gespielt**.', 'I played golf yesterday.'], ['Wir **sind** nach Köln **gefahren**.', 'We went to Cologne.'], ['**Hast** du gut **geschlafen**?', 'Did you sleep well?']),
        tip('One German Perfekt can mean several English tenses: “Ich habe gegessen” = I ate / I have eaten.'),
      ],
    },
    habensein: {
      title: 'haben or sein?',
      blocks: [
        p('Most verbs use **haben**. Use **sein** with verbs that describe:'),
        table(['Type', 'Examples'], ['movement from A to B', 'gehen, fahren, fliegen, kommen, laufen, ankommen'], ['a change of state', 'aufstehen, einschlafen, aufwachen, werden, sterben'], ['and these three', 'sein (gewesen), bleiben (geblieben), passieren (passiert)']),
        trap('**bleiben** uses sein even though nothing moves: Ich **bin** zu Hause geblieben.'),
        tip('With a direct object, fahren uses haben: Ich **habe** das Auto in die Garage gefahren.'),
      ],
    },
    regular: {
      title: 'Regular verbs: ge- … -t',
      blocks: [
        p('Regular (weak) verbs: **ge-** + stem + **-t**. Stems ending in -t or -d add **-et**.'),
        ex(['spielen → **ge**spiel**t**', 'played'], ['machen → **ge**mach**t**', 'made, did'], ['arbeiten → **ge**arbeit**et**', 'worked'], ['testen → **ge**test**et**', 'tested']),
      ],
    },
    irregular: {
      title: 'Irregular verbs: ge- … -en',
      blocks: [
        p('Irregular (strong) verbs: **ge-** + stem (often with a new vowel) + **-en**. Learn these as a set.'),
        table(['Infinitive', 'Participle', 'Auxiliary'], ['essen', 'gegessen', 'hat'], ['trinken', 'getrunken', 'hat'], ['sehen', 'gesehen', 'hat'], ['schreiben', 'geschrieben', 'hat'], ['schlafen', 'geschlafen', 'hat'], ['nehmen', 'genommen', 'hat'], ['backen', 'gebacken', 'hat'], ['gehen', 'gegangen', 'ist'], ['fahren', 'gefahren', 'ist'], ['kommen', 'gekommen', 'ist'], ['bleiben', 'geblieben', 'ist'], ['sein', 'gewesen', 'ist']),
        tip('A few “mixed” verbs change their vowel but end in -t: bringen → gebracht, denken → gedacht, wissen → gewusst.'),
      ],
    },
    prefixes: {
      title: 'Where ge- goes (and when it doesn’t)',
      blocks: [
        table(['Verb type', 'Participle'], ['separable prefix: ge- in the middle', 'auf**ge**standen, an**ge**rufen, ein**ge**kauft'], ['inseparable prefix (be-, ver-, er-, ge-, ent-…): no ge-', 'bezahlt, verstanden, erzählt, gewonnen'], ['verbs ending in -ieren: no ge-', 'studiert, telefoniert, probiert']),
      ],
    },
  },
  (pf) => [
    pf('habensein', 'Ich ___ gestern Golf gespielt.', 'habe', ['bin', 'hat', 'war']),
    pf('habensein', 'Wir ___ nach Köln gefahren.', 'sind', ['haben', 'hatten', 'seid'], 'fahren uses sein here because it describes travelling to a destination.'),
    pf('habensein', 'Er ___ ein Tor geschossen.', 'hat', ['ist', 'habe', 'hast']),
    pf('prefixes', 'Ich bin um 7 Uhr ___ . (aufstehen)', 'aufgestanden', ['geaufstanden', 'aufgesteht', 'aufstehen'], 'Here ge- goes between the separable prefix and the participle stem: auf-ge-standen.'),
    pf('irregular', 'Hast du gut ___ ? (schlafen)', 'geschlafen', ['geschlaft', 'geschläft', 'schlafen']),
    pf('irregular', 'Wir haben Pizza ___ . (essen)', 'gegessen', ['geesst', 'gegesst', 'geessen'], 'Irregular: essen → gegessen.'),
    pf('regular', 'Was hast du am Wochenende ___ ? (machen)', 'gemacht', ['gemachen', 'macht', 'gemachte']),
    pf('prefixes', 'Der FC hat 2:1 ___ ! (gewinnen)', 'gewonnen', ['gewinnt', 'gegewinnen', 'gewinnen'], 'Verbs with inseparable, unstressed prefixes such as ge-, be- and ver- do not add a participle ge-.'),
    pf('habensein', 'Ich ___ zu Hause geblieben.', 'bin', ['habe', 'hat', 'ist'], 'bleiben uses sein, even though there’s no movement.'),
    pf('irregular', 'Sie hat einen Kuchen ___ . (backen)', 'gebacken', ['backte', 'gebäckt', 'backen']),
    pf('regular', 'Ich habe den Code ___ . (testen)', 'getestet', ['getestt', 'testet', 'getesten']),
    pf('prefixes', 'Ich habe Informatik ___ . (studieren)', 'studiert', ['gestudiert', 'gestudieren', 'studieren'], '-ieren verbs never take ge-.'),
    pf('habensein', 'Wann ___ du angekommen?', 'bist', ['hast', 'ist', 'bin']),
    pf('prefixes', 'Ich habe die Rechnung schon ___ . (bezahlen)', 'bezahlt', ['gebezahlt', 'bezahlen', 'begezahlt'], 'be- is an inseparable prefix, so there is no ge-: bezahlt.'),
    pf('structure', 'Wir ___ den ganzen Tag gearbeitet.', 'haben', ['sind', 'hat', 'habt'], 'arbeiten uses haben; wir → haben in position 2, participle at the end.'),
  ],
);
