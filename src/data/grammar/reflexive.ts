import { defineSet, ex, p, table, tip } from './define';

export const reflexive = defineSet(
  { id: 'reflexive', name: 'Reflexive verbs', emoji: '🪞', level: 'A2', description: 'sich freuen, sich treffen: verbs that point back at the subject.' },
  {
    pronouns: {
      title: 'Reflexive pronouns',
      blocks: [
        p('A reflexive verb has a pronoun that refers back to the subject. Only **ich** and **du** have different accusative and dative forms. Everything in the third person, including formal **Sie**, uses **sich** (lowercase).'),
        table(['Subject', 'Accusative', 'Dative'], ['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er / sie / es', 'sich', 'sich'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie / Sie', 'sich', 'sich']),
      ],
    },
    common: {
      title: 'Common reflexive verbs',
      blocks: [
        p('Many verbs are reflexive in German but not in English:'),
        table(['Verb', 'Meaning', 'Example'], ['sich freuen auf', 'look forward to', 'Ich freue mich auf das Spiel.'], ['sich freuen über', 'be pleased about', 'Ich freue mich über das Geschenk.'], ['sich treffen', 'meet (up)', 'Wir treffen uns um acht.'], ['sich beeilen', 'hurry', 'Beeil dich!'], ['sich setzen', 'sit down', 'Setzen Sie sich bitte.'], ['sich fühlen', 'feel', 'Wie fühlst du dich?'], ['sich interessieren für', 'be interested in', 'Er interessiert sich für Golf.'], ['sich erinnern an', 'remember', 'Erinnerst du dich an ihn?'], ['sich vorstellen', 'introduce yourself', 'Darf ich mich vorstellen?'], ['sich entschuldigen', 'apologise', 'Ich entschuldige mich.']),
        tip('**auf** = something in the future, **über** = something that has already happened or that you already have.'),
      ],
    },
    dative: {
      title: 'mich or mir?',
      blocks: [
        p('Use the **accusative** (mich, dich) when the pronoun is the only object. Use the **dative** (mir, dir) when there is **another direct object**, such as a body part or clothing.'),
        ex(['Ich wasche **mich**.', 'I wash (myself).'], ['Ich wasche **mir** die Hände.', 'I wash my hands.'], ['Ich ziehe **mich** an.', 'I get dressed.'], ['Ich ziehe **mir** eine Jacke an.', 'I put on a jacket.']),
      ],
    },
    position: {
      title: 'Where the pronoun goes',
      blocks: [
        p('The reflexive pronoun usually comes right after the conjugated verb. If the subject is a pronoun after the verb, the reflexive comes after the subject.'),
        ex(['Ich **freue mich** sehr.', 'statement'], ['Morgen **treffen wir uns**.', 'inverted'], ['**Erinnerst du dich**?', 'question']),
      ],
    },
  },
  (q) => [
    q('pronouns', 'Ich freue ___ auf das Wochenende.', 'mich', ['mir', 'sich', 'mein'], 'ich → mich (accusative, no other object).'),
    q('pronouns', 'Freust du ___ auf Karneval?', 'dich', ['dir', 'sich', 'du'], 'du → dich.'),
    q('pronouns', 'Wir treffen ___ um acht vor dem Dom.', 'uns', ['euch', 'sich', 'wir'], 'wir → uns.'),
    q('pronouns', 'Setzen Sie ___ bitte! (formal)', 'sich', ['Sie', 'Ihnen', 'euch'], 'Formal Sie uses the lowercase reflexive “sich”.'),
    q('dative', 'Ich wasche ___ die Hände.', 'mir', ['mich', 'mein', 'sich'], 'There is another object (die Hände), so the reflexive is dative: mir.'),
    q('pronouns', 'Er interessiert ___ für Fußball.', 'sich', ['ihn', 'ihm', 'sein'], 'Third person → sich.'),
    q('common', '“Ich freue mich auf das Spiel” means…', 'I’m looking forward to the match.', ['I enjoyed the match.', 'I’m worried about the match.', 'I’m watching the match.'], 'sich freuen auf = look forward to.'),
    q('common', 'Beeil ___ ! Der Zug fährt gleich. (du)', 'dich', ['dir', 'sich', 'du'], 'sich beeilen = hurry; du → dich.'),
    q('position', '“Do you remember?” (sich erinnern, du)', 'Erinnerst du dich?', ['Erinnerst dich du?', 'Erinnerst du sich?', 'Erinnerst du dir?'], 'Verb, subject pronoun, then the reflexive pronoun: dich.'),
    q('dative', 'Ich ziehe ___ eine Jacke an.', 'mir', ['mich', 'sich', 'mein'], 'eine Jacke is the direct object, so the reflexive is dative: mir.'),
    q('dative', 'Ich ziehe ___ schnell an.', 'mich', ['mir', 'sich', 'mein'], 'No other object, so the reflexive is accusative: mich.'),
    q('common', 'Darf ich ___ vorstellen? Ich bin Tom.', 'mich', ['mein', 'sich', 'ich'], 'sich vorstellen = introduce yourself; ich → mich.'),
    q('pronouns', 'Ihr müsst ___ beeilen!', 'euch', ['sich', 'uns', 'ihr'], 'ihr → euch.'),
    q('common', 'Wie fühlst du ___ ?', 'dich', ['dir', 'sich', 'du'], 'sich fühlen; du → dich.'),
    q('common', 'Ich freue mich ___ dein Geschenk. (it’s already here)', 'über', ['auf', 'an', 'für'], 'sich freuen über = be pleased about something you already have.'),
  ],
);
