import { defineSet, ex, p, tip, trap } from './define';

export const separable = defineSet(
  { id: 'separable', name: 'Separable verbs', emoji: '✂️', level: 'A1', description: 'anrufen, aufstehen, mitkommen: when the prefix jumps to the end.' },
  {
    split: {
      title: 'The prefix goes to the end',
      blocks: [
        p('Many verbs have a stressed prefix such as **an, auf, aus, ein, mit, zu, zurück, fern, vor, ab** or **los**. In a main clause, the conjugated part goes in position 2 and the prefix goes to the **end**.'),
        ex(['**an**rufen → Ich **rufe** dich morgen **an**.', 'I’ll call you tomorrow.'], ['**auf**stehen → Ich **stehe** um 7 Uhr **auf**.', 'I get up at 7.'], ['**mit**kommen → **Kommst** du **mit**?', 'Are you coming along?'], ['**fern**sehen → Wir **sehen** heute Abend **fern**.', 'We’re watching TV tonight.']),
        tip('Separable prefixes are stressed: **AN**rufen, **AUF**stehen. If you hear the stress on the prefix, expect it to split.'),
      ],
    },
    together: {
      title: 'When they stay together',
      blocks: [
        p('The verb stays in one piece when it is an **infinitive** at the end (for example with a modal verb), and when it is the conjugated verb at the **end of a subordinate clause**.'),
        ex(['Ich muss morgen früh **aufstehen**.', 'I have to get up early tomorrow.'], ['Kannst du mich **anrufen**?', 'Can you call me?'], ['…, weil ich so früh **aufstehe**.', '…because I get up so early.']),
      ],
    },
    perfekt: {
      title: 'Perfekt: ge- goes in the middle',
      blocks: [
        p('In the past participle, **ge-** goes between the prefix and the rest of the verb.'),
        ex(['an**ge**rufen', 'anrufen → Ich habe dich angerufen.'], ['auf**ge**standen', 'aufstehen → Ich bin um 7 aufgestanden.'], ['ein**ge**kauft', 'einkaufen → Wir haben eingekauft.'], ['mit**ge**kommen', 'mitkommen → Sie ist mitgekommen.']),
      ],
    },
    inseparable: {
      title: 'Inseparable prefixes',
      blocks: [
        p('The prefixes **be-, ge-, er-, ver-, zer-, ent-, emp-** and **miss-** never split off. They are unstressed, and these verbs take **no ge-** in the Perfekt.'),
        ex(['Ich **verstehe** das nicht. → Ich habe das **verstanden**.', 'I don’t understand that. → I understood that.'], ['Ich **bezahle**. → Ich habe **bezahlt**.', 'I’ll pay. → I paid.'], ['Er **erzählt** einen Witz.', 'He tells a joke.']),
        trap('**bekommen** means “to get / receive”, not “to become”. “To become” is **werden**.'),
      ],
    },
  },
  (q) => [
    q('split', '“I’m calling my mother.” (anrufen)', 'Ich rufe meine Mutter an.', ['Ich anrufe meine Mutter.', 'Ich rufe an meine Mutter.', 'Ich meine Mutter anrufe.'], 'anrufen splits: rufe in position 2, an at the end.'),
    q('split', '“When does the train arrive?” (ankommen)', 'Wann kommt der Zug an?', ['Wann ankommt der Zug?', 'Wann kommt an der Zug?', 'Wann der Zug ankommt?'], 'In a W-question the verb is still in position 2, and the prefix goes to the end.'),
    q('together', 'Ich muss morgen früh ___ . (aufstehen)', 'aufstehen', ['stehe auf', 'auf stehen', 'aufstehe'], 'With a modal verb, the separable verb is an infinitive at the end, written as one word.'),
    q('together', 'Ich bin müde, weil ich so früh ___ . (aufstehen)', 'aufstehe', ['stehe auf', 'aufstehen', 'auf stehe'], '“weil” sends the verb to the end, where the prefix joins it again: aufstehe.'),
    q('perfekt', 'Gestern habe ich meine Oma ___ . (anrufen)', 'angerufen', ['geanrufen', 'anrufen', 'angeruft'], 'ge- goes between prefix and stem: an-ge-rufen.'),
    q('perfekt', 'Wir haben im Supermarkt ___ . (einkaufen)', 'eingekauft', ['geeinkauft', 'eingekaufen', 'einkauft'], 'ein-ge-kauft.'),
    q('inseparable', '“I don’t understand that.” (verstehen)', 'Ich verstehe das nicht.', ['Ich stehe das nicht ver.', 'Ich stehe ver das nicht.', 'Ich verstehen das nicht.'], 'ver- is inseparable, so the verb never splits.'),
    q('inseparable', 'Ich habe deine Nachricht ___ . (bekommen)', 'bekommen', ['gebekommen', 'bekommt', 'begekommen'], 'be- is inseparable, so there is no ge-: bekommen → hat bekommen.'),
    q('inseparable', '“bekommen” means…', 'to get / receive', ['to become', 'to come back', 'to arrive'], 'A classic false friend. “To become” is “werden”.'),
    q('split', '“Kommst du mit?” means…', 'Are you coming along?', ['Are you coming back?', 'Are you coming in?', 'Are you coming with your car?'], 'mitkommen = to come along.'),
    q('split', '“We’re watching TV tonight.” (fernsehen)', 'Wir sehen heute Abend fern.', ['Wir fernsehen heute Abend.', 'Wir heute Abend fernsehen.', 'Wir sehen heute fern Abend.'], 'fernsehen splits: sehen … fern.'),
    q('inseparable', 'Which of these verbs is separable?', 'einladen', ['bezahlen', 'verstehen', 'erzählen'], 'ein- is a separable prefix: Ich lade dich ein. be-, ver- and er- never split.'),
    q('split', '“The film starts at 8 pm.” (anfangen)', 'Der Film fängt um 20 Uhr an.', ['Der Film anfängt um 20 Uhr.', 'Der Film fangt um 20 Uhr an.', 'Der Film um 20 Uhr anfängt.'], 'anfangen splits, and fangen also changes a → ä for er/sie/es: fängt … an.'),
    q('together', 'Kannst du mich morgen ___ ? (anrufen)', 'anrufen', ['rufen an', 'angerufen', 'anruft'], 'After a modal, the whole infinitive goes to the end: anrufen.'),
  ],
);
