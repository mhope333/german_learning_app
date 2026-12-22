import { defineSet, ex, p, table, tip, trap } from './define';

export const praeteritum = defineSet(
  { id: 'praeteritum', name: 'Präteritum: war, hatte, konnte', emoji: '📜', level: 'A2', description: 'The simple past that Germans actually say: sein, haben and the modals.' },
  {
    when: {
      title: 'When to use the Präteritum',
      blocks: [
        p('In conversation, most verbs use the **Perfekt** (Ich habe gespielt). But **sein, haben** and the **modal verbs** normally use the **Präteritum**, because it is shorter.'),
        ex(['Ich **war** gestern im Kino.', 'more natural than “Ich bin gestern im Kino gewesen”'], ['Wir **hatten** keine Zeit.', 'We had no time.'], ['Ich **konnte** nicht kommen.', 'I couldn’t come.']),
        tip('In books, news and fairy tales, the Präteritum is used for all verbs: “Es **war** einmal…” (Once upon a time…).'),
      ],
    },
    seinhaben: {
      title: 'sein → war, haben → hatte',
      blocks: [
        table(['', 'sein', 'haben'], ['ich', 'war', 'hatte'], ['du', 'warst', 'hattest'], ['er / sie / es', 'war', 'hatte'], ['wir', 'waren', 'hatten'], ['ihr', 'wart', 'hattet'], ['sie / Sie', 'waren', 'hatten']),
        tip('In the Präteritum, **ich and er/sie/es are always the same**: ich war, er war; ich hatte, sie hatte.'),
      ],
    },
    modals: {
      title: 'Modals: drop the umlaut, add -te',
      blocks: [
        table(['Infinitive', 'Präteritum', 'English'], ['können', 'konnte', 'could, was able to'], ['müssen', 'musste', 'had to'], ['dürfen', 'durfte', 'was allowed to'], ['wollen', 'wollte', 'wanted to'], ['sollen', 'sollte', 'was supposed to'], ['mögen', 'mochte', 'liked']),
        p('Endings: ich konnte, du konnte**st**, er konnte, wir konnte**n**, ihr konnte**t**, sie konnte**n**.'),
        trap('Don’t add the umlaut back: **konnte** = could (past). **könnte** = could / would be able to (hypothetical). The same goes for musste/müsste and durfte/dürfte.'),
        tip('**möchte** has no past of its own. For “wanted to”, use **wollte**.'),
      ],
    },
    others: {
      title: 'Other useful Präteritum forms',
      blocks: [
        table(['Infinitive', 'Präteritum', 'Example'], ['es gibt', 'es **gab**', 'Es gab Kuchen. (There was cake.)'], ['wissen', 'wusste', 'Das wusste ich nicht. (I didn’t know that.)'], ['werden', 'wurde', 'Es wurde spät. (It got late.)'], ['regular verbs', 'stem + -te', 'spielen → spielte, machen → machte']),
      ],
    },
  },
  (q) => [
    q('seinhaben', 'Gestern ___ ich im Kino. (sein)', 'war', ['wart', 'warst', 'ware'], 'sein → ich war.'),
    q('seinhaben', 'Wo ___ du am Wochenende? (sein, past)', 'warst', ['war', 'wart', 'wurdest'], 'du warst.'),
    q('seinhaben', 'Letzte Woche ___ wir keine Zeit. (haben)', 'hatten', ['hattet', 'hatte', 'hattest'], 'wir hatten.'),
    q('modals', 'Ich ___ gestern nicht kommen. (können)', 'konnte', ['könnte', 'kann', 'konnten'], 'konnte (no umlaut) = couldn’t (past). könnte = could/would be able to (hypothetical).'),
    q('modals', 'Als Kind ___ ich keinen Fisch. (mögen)', 'mochte', ['mögte', 'möchte', 'magte'], 'mögen → mochte. “möchte” means “would like”.'),
    q('modals', 'Letzten Samstag ___ er arbeiten. (müssen)', 'musste', ['müsste', 'mussten', 'musstet'], 'müssen → musste (no umlaut).'),
    q('modals', 'Wir ___ nach Köln fahren. (wollen, past)', 'wollten', ['wolltet', 'willten', 'wollte'], 'wir wollten.'),
    q('others', '“Es gab Kuchen” means…', 'There was cake.', ['There is cake.', 'There will be cake.', 'It gave cake.'], 'es gibt (there is) → es gab (there was).'),
    q('seinhaben', 'Ihr ___ sehr nett zu mir. (sein, past)', 'wart', ['wartet', 'waren', 'warst'], 'ihr wart (no -et: “wartet” is from warten, to wait).'),
    q('seinhaben', 'Du ___ recht! (haben, past)', 'hattest', ['hattet', 'hatte', 'hast'], 'du hattest. “hast” is present tense.'),
    q('others', '___ du das? (wissen, past)', 'Wusstest', ['Wisstest', 'Weißtest', 'Wusste'], 'wissen → wusste; du wusstest.'),
    q('when', 'Ich ___ dich gestern anrufen, aber ich ___ keine Zeit.', 'wollte … hatte', ['will … habe', 'wollte … hat', 'wolltet … hatten'], 'Modals and haben use the Präteritum in speech: ich wollte, ich hatte.'),
    q('modals', 'Wir ___ nicht ins Stadion. (dürfen, past)', 'durften', ['dürften', 'durftet', 'darften'], 'dürfen → durfte (no umlaut); wir durften.'),
    q('when', 'In conversation, which verb normally uses the Präteritum instead of the Perfekt?', 'sein', ['spielen', 'essen', 'fahren'], 'sein, haben and the modals usually use the Präteritum. Most other verbs use the Perfekt in speech.'),
  ],
);
