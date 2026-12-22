import { defineSet, ex, p, table, tip } from './define';

export const cases = defineSet(
  { id: 'cases', name: 'Accusative & dative', emoji: '🎯', level: 'A1', description: 'den/dem/einen/einem: the bits that change.' },
  {
    overview: {
      title: 'The article changes with the case',
      blocks: [
        p('The **case** shows a noun’s job in the sentence. The **nominative** is the subject, the **accusative** is the direct object, and the **dative** is the indirect object (usually the person receiving something).'),
        ex(['**Der** Mann trinkt einen Kaffee.', 'nominative: who is drinking?'], ['Ich sehe **den** Mann.', 'accusative: whom do I see?'], ['Ich gebe **dem** Mann ein Bier.', 'dative: to whom do I give it?']),
        table(['', 'masculine', 'feminine', 'neuter', 'plural'], ['Nominative', 'der', 'die', 'das', 'die'], ['Accusative', '**den**', 'die', 'das', 'die'], ['Dative', '**dem**', '**der**', '**dem**', '**den** (+n)']),
        tip('In the accusative, only the masculine changes: der → den. Feminine, neuter and plural stay the same as the nominative.'),
        p('There is also a **genitive** (des Mannes). In everyday speech it is often replaced by **von** + dative: das Auto **von meinem** Vater.'),
      ],
    },
    indefinite: {
      title: 'ein, kein and possessives',
      blocks: [
        table(['', 'masculine', 'feminine', 'neuter', 'plural'], ['Nominative', 'ein', 'eine', 'ein', 'keine'], ['Accusative', '**einen**', 'eine', 'ein', 'keine'], ['Dative', '**einem**', '**einer**', '**einem**', '**keinen**']),
        p('**kein** and the possessives (mein, dein, sein…) take exactly the same endings.'),
        ex(['Ich habe **einen** Bruder.', 'haben + accusative'], ['Es gibt **kein** Problem.', 'neuter accusative: no ending']),
      ],
    },
    acc: {
      title: 'Accusative triggers',
      blocks: [
        p('Use the accusative for the **direct object** of most verbs (haben, sehen, kaufen, trinken, lieben, brauchen, es gibt…) and after these prepositions:'),
        table(['Preposition', 'Example'], ['durch (through)', 'durch **den** Park'], ['für (for)', 'für **meinen** Vater'], ['gegen (against)', 'gegen **den** FC'], ['ohne (without)', 'ohne **meine** Brille'], ['um (around, at)', 'um **den** Dom, um 8 Uhr']),
        tip('Remember “**DOGFU**”: durch, ohne, gegen, für, um.'),
      ],
    },
    dat: {
      title: 'Dative triggers',
      blocks: [
        p('Use the dative for the **indirect object** (Ich gebe **meiner** Oma ein Geschenk), after dative verbs (helfen, danken, gefallen, gehören, schmecken) and after these prepositions:'),
        table(['Preposition', 'Example'], ['aus (out of, from)', 'aus **dem** Haus'], ['bei (at someone’s)', 'bei **meinen** Eltern'], ['mit (with, by)', 'mit **dem** Zug'], ['nach (after, to)', 'nach **dem** Spiel'], ['seit (since, for)', 'seit **einem** Jahr'], ['von (from, of)', 'von **der** Arbeit'], ['zu (to)', 'zu **dem** Arzt = **zum** Arzt']),
        tip('Contractions: zu dem → **zum**, zu der → **zur**, bei dem → **beim**, von dem → **vom**.'),
        p('Fixed phrase: Wie geht es **dir** / **Ihnen**? (How are you?)'),
      ],
    },
  },
  (c) => [
    c('indefinite', 'Ich habe ___ Bruder.', 'einen', ['ein', 'einem', 'eine'], 'haben + accusative; masculine ein → einen.'),
    c('overview', 'Ich sehe ___ Schiedsrichter.', 'den', ['der', 'dem', 'des'], 'Accusative masculine: der → den.'),
    c('acc', 'Das Geschenk ist für ___ Mutter.', 'meine', ['meiner', 'meinen', 'meinem'], 'für + accusative; feminine stays “meine”.'),
    c('dat', 'Ich fahre mit ___ Zug.', 'dem', ['den', 'der', 'das'], 'mit always takes the dative; masculine → dem.'),
    c('dat', 'Ich gebe ___ Oma ein Geschenk.', 'meiner', ['meine', 'meinem', 'meinen'], 'Indirect object = dative; feminine → meiner.'),
    c('indefinite', 'Wir trinken ___ Kaffee.', 'einen', ['ein', 'einem', 'eine'], 'Direct object, masculine → einen.'),
    c('dat', 'Ich wohne bei ___ Eltern.', 'meinen', ['meine', 'meiner', 'meinem'], 'bei + dative; plural → meinen (+ -n on the noun if possible).'),
    c('dat', 'Nach ___ Spiel gehen wir ins Brauhaus.', 'dem', ['das', 'den', 'der'], 'nach + dative; neuter das → dem.'),
    c('dat', 'Kannst du ___ helfen? (ich)', 'mir', ['mich', 'ich', 'mein'], 'helfen takes the dative: mir, dir, ihm …'),
    c('dat', 'Wie geht es ___ ? (Sie, formal)', 'Ihnen', ['Sie', 'Ihr', 'Ihre'], 'Dative of Sie = Ihnen.'),
    c('acc', 'Ich liebe ___ . (du)', 'dich', ['dir', 'du', 'dein'], 'lieben takes the accusative: mich, dich …'),
    c('dat', 'Er spielt mit ___ Freunden Fußball.', 'seinen', ['seine', 'seiner', 'seinem'], 'mit + dative plural → seinen Freunden.'),
    c('indefinite', 'Es gibt ___ Problem.', 'kein', ['keinen', 'keine', 'keinem'], '“es gibt” + accusative; neuter stays “kein”.'),
    c('acc', 'Ich habe ein Geschenk für ___ Vater.', 'meinen', ['meinem', 'mein', 'meiner'], 'für + accusative; masculine → meinen.'),
    c('dat', 'Ich komme gerade von ___ Arbeit.', 'der', ['die', 'dem', 'den'], 'von + dative; feminine die → der.'),
  ],
);
