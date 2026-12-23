import { defineSet, ex, p, table, tip, trap } from './define';

export const modals = defineSet(
  { id: 'modals', name: 'Modal verbs', emoji: '🧩', level: 'A1', description: 'können, müssen, wollen, dürfen, mögen/möchten, sollen.' },
  {
    meanings: {
      title: 'What each modal means',
      blocks: [
        table(['Modal', 'Meaning', 'Example'], ['können', 'can, be able to', 'Ich **kann** gut kochen.'], ['müssen', 'must, have to', 'Ich **muss** arbeiten.'], ['dürfen', 'may, be allowed to', 'Hier **darf** man parken.'], ['wollen', 'want (to)', 'Wir **wollen** ins Stadion.'], ['sollen', 'should, be supposed to', 'Du **sollst** mehr trinken.'], ['mögen', 'like', 'Ich **mag** Fisch.'], ['möchten', 'would like (polite)', 'Ich **möchte** ein Kölsch.']),
        trap('**nicht müssen** = don’t have to. **nicht dürfen** = must not. “Du musst nicht kommen” means you don’t have to come.'),
        trap('**Ich will** means “I want”, not “I will”. For the future, use **werden** or just the present tense.'),
        tip('**mögen** is mostly used with a noun (Ich mag Kuchen). For “would like”, the polite word is **möchte**.'),
      ],
    },
    forms: {
      title: 'Conjugation',
      blocks: [
        p('Modals are irregular in the singular: **ich and er/sie/es are the same, with no ending**, and most change their vowel.'),
        table(['', 'können', 'müssen', 'dürfen', 'wollen'], ['ich', 'kann', 'muss', 'darf', 'will'], ['du', 'kannst', 'musst', 'darfst', 'willst'], ['er / sie / es', 'kann', 'muss', 'darf', 'will'], ['wir', 'können', 'müssen', 'dürfen', 'wollen'], ['ihr', 'könnt', 'müsst', 'dürft', 'wollt'], ['sie / Sie', 'können', 'müssen', 'dürfen', 'wollen']),
        table(['', 'sollen', 'mögen', 'möchten'], ['ich', 'soll', 'mag', 'möchte'], ['du', 'sollst', 'magst', 'möchtest'], ['er / sie / es', 'soll', 'mag', 'möchte'], ['wir', 'sollen', 'mögen', 'möchten'], ['ihr', 'sollt', 'mögt', 'möchtet'], ['sie / Sie', 'sollen', 'mögen', 'möchten']),
      ],
    },
    position: {
      title: 'Where the verbs go',
      blocks: [
        p('The conjugated modal goes in **position 2** and the other verb goes to the **end** as an infinitive.'),
        ex(['Ich **kann** gut Tennis **spielen**.', 'statement'], ['**Kannst** du mir **helfen**?', 'yes/no question: modal first'], ['…, weil ich am Samstag **arbeiten muss**.', 'subordinate clause: modal at the very end']),
      ],
    },
  },
  (m) => [
    m('meanings', 'Ich ___ ein Kölsch, bitte. (would like)', 'möchte', ['mag', 'muss', 'will'], '“möchte” is the polite “would like”.'),
    m('forms', '___ ich helfen? (können)', 'Kann', ['Können', 'Kannst', 'Könnt'], 'können: ich kann. “Kann ich helfen?” means “Can I help?”'),
    m('forms', 'Du ___ den Kuchen probieren! (must)', 'musst', ['muss', 'müsst', 'müssen']),
    m('forms', 'Wir ___ heute Fußball spielen. (want)', 'wollen', ['wollt', 'will', 'willst']),
    m('meanings', 'Hier ___ man nicht rauchen. (allowed)', 'darf', ['muss', 'kann', 'will'], 'dürfen = to be allowed. “nicht dürfen” = must not.'),
    m('meanings', 'Ich ___ keinen Fisch. (like)', 'mag', ['möchte', 'mögen', 'magst']),
    m('meanings', '“Du musst nicht kommen” means…', 'You don’t have to come.', ['You must not come.', 'You can’t come.', 'You won’t come.'],
      'Careful! “nicht müssen” = don’t have to. “Must not” = “nicht dürfen”.'),
    m('position', 'Which sentence uses the usual neutral word order with a modal verb?', 'Ich kann gut Tennis spielen.', ['Ich kann spielen gut Tennis.', 'Ich spielen kann gut Tennis.', 'Ich kann gut spielen Tennis.'],
      'In a neutral declarative main clause, the conjugated modal is in position 2 and the infinitive comes at the end.'),
    m('forms', 'Er ___ am Sonntag arbeiten. (has to)', 'muss', ['musst', 'müssen', 'mussen']),
    m('forms', '___ du mitkommen? (want)', 'Willst', ['Wollst', 'Will', 'Wollt'], 'wollen: ich will, du willst, er will.'),
    m('forms', 'Du ___ die Hausaufgaben machen. (should)', 'sollst', ['sollt', 'soll', 'sollen']),
    m('position', 'Ich kann nicht kommen, weil ich arbeiten ___ .', 'muss', ['müssen', 'musst', 'gemusst'], 'In a weil-clause, the conjugated modal goes to the very end: …, weil ich arbeiten muss.'),
    m('meanings', '“Ich will ein Bier” means…', 'I want a beer.', ['I will have a beer later.', 'I must have a beer.', 'I used to drink beer.'], '“wollen” means “to want”. It is a false friend of English “will”.'),
  ],
);
