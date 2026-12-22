import { defineSet, ex, p, table, tip, trap } from './define';

export const twoway = defineSet(
  { id: 'twoway', name: 'Two-way prepositions', emoji: '↔️', level: 'A2', description: 'in den Park or im Park? Wohin takes accusative, wo takes dative.' },
  {
    wowohin: {
      title: 'Wohin? → accusative. Wo? → dative.',
      blocks: [
        p('Nine prepositions can take either case: **an, auf, hinter, in, neben, über, unter, vor, zwischen**.'),
        table(['Question', 'Meaning', 'Case', 'Example'], ['**Wohin?**', 'movement to a new place', 'accusative', 'Ich gehe in **den** Park.'], ['**Wo?**', 'location, no change of place', 'dative', 'Ich bin in **dem** (im) Park.']),
        ex(['Ich hänge das Bild an **die** Wand.', 'I hang the picture on the wall (wohin?)'], ['Das Bild hängt an **der** Wand.', 'The picture is hanging on the wall (wo?)'], ['Das Auto steht vor **dem** Haus.', 'The car is in front of the house (wo?)']),
        tip('Ask yourself: is something **moving to** this place, or is it **already there**?'),
      ],
    },
    pairs: {
      title: 'Verb pairs: legen/liegen, stellen/stehen…',
      blocks: [
        p('Action verbs (someone puts something somewhere) take the **accusative**. Position verbs (something is somewhere) take the **dative**.'),
        table(['Action → accusative', 'Position → dative'], ['**legen** (lay down): Ich lege das Handy auf **den** Tisch.', '**liegen** (lie): Das Handy liegt auf **dem** Tisch.'], ['**stellen** (stand up): Ich stelle die Milch in **den** Kühlschrank.', '**stehen** (stand): Die Milch steht im Kühlschrank.'], ['**setzen** (sit down): Ich setze mich auf **das** Sofa.', '**sitzen** (sit): Ich sitze auf **dem** Sofa.'], ['**hängen** (hang up): Ich hänge die Jacke an **den** Haken.', '**hängen** (hang): Die Jacke hängt an **dem** Haken.']),
      ],
    },
    contractions: {
      title: 'im, ins, am, ans',
      blocks: [
        table(['Short form', 'Long form', 'Case', 'Example'], ['**im**', 'in dem', 'dative', 'Wir sind **im** Kino.'], ['**ins**', 'in das', 'accusative', 'Wir gehen **ins** Kino.'], ['**am**', 'an dem', 'dative', 'Wir wohnen **am** Rhein.'], ['**ans**', 'an das', 'accusative', 'Wir fahren **ans** Meer.']),
        tip('The short forms are normal in everyday German. You can still use the long form for emphasis, e.g. “in dem Kino, das ich meine”.'),
      ],
    },
    places: {
      title: 'Going places: nach, zu, in, bei, an',
      blocks: [
        table(['Kind of place', 'Wohin? (to)', 'Wo? (at/in)'], ['cities, most countries', '**nach** Köln', '**in** Köln'], ['places with an article', '**in die** Stadt, **ins** Kino', '**in der** Stadt, **im** Kino'], ['people, shops, buildings', '**zu** Oma, **zum** Arzt', '**bei** Oma, **beim** Arzt'], ['water, edges', '**an den** Rhein', '**am** Rhein'], ['home', '**nach** Hause', '**zu** Hause']),
        trap('“Ich gehe **nach Hause**” = I’m going home. “Ich bin **zu Hause**” = I’m at home.'),
      ],
    },
  },
  (q) => [
    q('contractions', 'Wir gehen heute Abend ___ Kino.', 'ins', ['im', 'in', 'in dem'], 'Movement (wohin?) → accusative: in das = ins.'),
    q('contractions', 'Wir sind gerade ___ Kino.', 'im', ['ins', 'in das', 'in den'], 'Location (wo?) → dative: in dem = im.'),
    q('pairs', 'Ich lege das Handy auf ___ Tisch.', 'den', ['dem', 'der', 'das'], 'legen is an action (wohin?) → accusative: auf den Tisch.'),
    q('pairs', 'Das Handy liegt auf ___ Tisch.', 'dem', ['den', 'der', 'das'], 'liegen is a position (wo?) → dative: auf dem Tisch.'),
    q('wowohin', 'Ich hänge das Bild an ___ Wand.', 'die', ['der', 'dem', 'den'], 'Movement to the wall → accusative; die Wand stays “die”.'),
    q('wowohin', 'Das Bild hängt an ___ Wand.', 'der', ['die', 'dem', 'den'], 'Location → dative; feminine die → der.'),
    q('wowohin', 'Die Katze sitzt unter ___ Tisch.', 'dem', ['den', 'der', 'die'], 'sitzen = position (wo?) → dative: unter dem Tisch.'),
    q('places', 'Am Wochenende fahren wir ___ Rhein.', 'an den', ['am', 'an dem', 'an der'], 'Going to water (wohin?) → an + accusative: an den Rhein.'),
    q('places', 'Heute Abend sind wir ___ meinen Schwiegereltern. (at their place)', 'bei', ['zu', 'nach', 'an'], 'At someone’s home = bei + dative.'),
    q('places', 'Ich fahre morgen ___ Köln.', 'nach', ['zu', 'bei', 'an'], 'To a city = nach (no article).'),
    q('places', 'Ich gehe jetzt ___ Hause.', 'nach', ['zu', 'in', 'bei'], '“nach Hause” = (going) home; “zu Hause” = at home.'),
    q('pairs', 'Ich setze mich auf ___ Sofa.', 'das', ['dem', 'den', 'der'], 'sich setzen = action (wohin?) → accusative: auf das Sofa.'),
    q('pairs', 'Ich sitze auf ___ Sofa.', 'dem', ['das', 'den', 'der'], 'sitzen = position (wo?) → dative: auf dem Sofa.'),
    q('pairs', 'Stell die Milch bitte in ___ Kühlschrank.', 'den', ['dem', 'der', 'das'], 'stellen = action (wohin?) → accusative: in den Kühlschrank.'),
    q('wowohin', 'Wo ist das Auto? – Es steht vor ___ Haus.', 'dem', ['das', 'den', 'der'], 'wo? → dative: vor dem Haus.'),
    q('wowohin', 'Which question word tells you to use the accusative after “in”?', 'Wohin?', ['Wo?', 'Wann?', 'Woher?'], 'Wohin? (where to?) → accusative. Wo? (where?) → dative.'),
  ],
);
