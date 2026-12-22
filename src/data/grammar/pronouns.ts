import { defineSet, ex, p, table, tip, trap } from './define';

export const pronouns = defineSet(
  { id: 'pronouns', name: 'Pronouns & possessives', emoji: '🙋', level: 'A1', description: 'ich/mich/mir and mein/dein/sein: who is doing what to whom.' },
  {
    personal: {
      title: 'Personal pronouns in three cases',
      blocks: [
        table(['Nominative', 'Accusative', 'Dative', 'English'], ['ich', 'mich', 'mir', 'I / me'], ['du', 'dich', 'dir', 'you (informal)'], ['er', 'ihn', 'ihm', 'he / him'], ['sie', 'sie', 'ihr', 'she / her'], ['es', 'es', 'ihm', 'it'], ['wir', 'uns', 'uns', 'we / us'], ['ihr', 'euch', 'euch', 'you (plural)'], ['sie', 'sie', 'ihnen', 'they / them'], ['Sie', 'Sie', 'Ihnen', 'you (formal)']),
        tip('Only er changes in the accusative among the third-person pronouns: er → **ihn**. sie, es and Sie look the same in nominative and accusative.'),
      ],
    },
    cases: {
      title: 'Which case do I need?',
      blocks: [
        p('**Nominative** is the subject: **Ich** sehe dich. **Accusative** is the direct object: Ich sehe **dich**. **Dative** is the indirect object (the person receiving something): Ich gebe **dir** das Buch.'),
        p('Some everyday verbs always take the **dative**:'),
        ex(['Kannst du **mir** helfen?', 'Can you help me? (helfen)'], ['Ich danke **Ihnen**.', 'Thank you. (danken)'], ['Das Essen schmeckt **mir**.', 'I like the food. (schmecken)'], ['Wie gefällt **dir** Köln?', 'How do you like Cologne? (gefallen)'], ['Das Buch gehört **ihr**.', 'The book belongs to her. (gehören)'], ['Wie geht es **dir**?', 'How are you?']),
      ],
    },
    forms: {
      title: 'Possessives: my, your, his…',
      blocks: [
        table(['Person', 'Possessive', 'Example'], ['ich', 'mein', 'mein Vater'], ['du', 'dein', 'dein Bruder'], ['er / es', 'sein', 'sein Auto'], ['sie (she)', 'ihr', 'ihr Mann'], ['wir', 'unser', 'unser Haus'], ['ihr', 'euer', 'euer Garten'], ['sie (they)', 'ihr', 'ihr Hund'], ['Sie', 'Ihr', 'Ihr Auto']),
        trap('**ihr** can mean “her”, “their” or (as a subject) “you all”. Capital **Ihr** means formal “your”.'),
        tip('**euer** loses its second e when it gets an ending: **eure** Eltern, mit **eurem** Auto.'),
      ],
    },
    endings: {
      title: 'Possessive endings',
      blocks: [
        p('Possessives (and **kein**) take the same endings as **ein**. The ending depends on the gender and case of the noun that follows, not on the owner.'),
        table(['', 'masculine', 'feminine', 'neuter', 'plural'], ['Nominative', 'mein', 'mein**e**', 'mein', 'mein**e**'], ['Accusative', 'mein**en**', 'mein**e**', 'mein', 'mein**e**'], ['Dative', 'mein**em**', 'mein**er**', 'mein**em**', 'mein**en**']),
        ex(['Das ist **meine** Schwester.', 'feminine, nominative'], ['Ich besuche **meinen** Vater.', 'masculine, accusative'], ['Wir fahren mit **unserem** Auto.', 'neuter, dative']),
      ],
    },
  },
  (q) => [
    q('endings', 'Das ist ___ Schwester. (my)', 'meine', ['mein', 'meinen', 'meiner'], 'die Schwester is feminine nominative → meine.'),
    q('forms', 'Ist das ___ Auto, Herr Müller? (your, formal)', 'Ihr', ['dein', 'sein', 'euer'], 'Formal “your” is Ihr with a capital I.'),
    q('forms', 'Anna und ___ Bruder kommen heute. (her)', 'ihr', ['sein', 'sie', 'ihre'], 'Her = ihr. der Bruder is masculine nominative, so there is no ending.'),
    q('forms', 'Tom und ___ Freundin kommen auch. (his)', 'seine', ['ihre', 'sein', 'seiner'], 'His = sein; die Freundin is feminine → seine.'),
    q('personal', 'Ich sehe ___ . (er)', 'ihn', ['ihm', 'er', 'sein'], 'sehen takes the accusative: er → ihn.'),
    q('cases', 'Kannst du ___ helfen? (wir)', 'uns', ['wir', 'unser', 'euch'], 'helfen takes the dative; wir → uns.'),
    q('cases', 'Das Essen schmeckt ___ sehr gut. (ich)', 'mir', ['mich', 'ich', 'mein'], 'schmecken takes the dative: Das schmeckt mir.'),
    q('cases', 'Ich danke ___ ! (Sie)', 'Ihnen', ['Sie', 'Ihr', 'Ihre'], 'danken takes the dative: Sie → Ihnen.'),
    q('endings', 'Wo sind ___ Eltern? (your, du)', 'deine', ['dein', 'deinen', 'deiner'], 'Plural nominative → deine.'),
    q('endings', 'Ich besuche ___ Vater. (my)', 'meinen', ['mein', 'meinem', 'meiner'], 'besuchen takes the accusative; masculine → meinen.'),
    q('endings', 'Wir fahren mit ___ Auto. (our)', 'unserem', ['unser', 'unseren', 'unsere'], 'mit + dative; neuter → unserem.'),
    q('forms', 'Ist das ___ Haus? (your, ihr)', 'euer', ['eure', 'euren', 'eurem'], 'das Haus is neuter nominative, so there is no ending: euer Haus.'),
    q('cases', 'Das Buch gehört ___ . (sie, she)', 'ihr', ['sie', 'ihn', 'ihre'], 'gehören takes the dative: sie → ihr.'),
    q('personal', 'Ich rufe ___ morgen an. (du)', 'dich', ['dir', 'du', 'dein'], 'anrufen takes the accusative: du → dich.'),
    q('cases', 'Wie gefällt ___ Köln? (du)', 'dir', ['dich', 'du', 'dein'], 'gefallen takes the dative: Köln gefällt mir / dir.'),
  ],
);
