import { defineSet, ex, p, table, tip } from './define';

export const adjectives = defineSet(
  { id: 'adjectives', name: 'Adjective endings', emoji: '🍺', level: 'A2', description: 'ein kaltes Kölsch, der gute Wein: endings before a noun.' },
  {
    when: {
      title: 'When does an adjective need an ending?',
      blocks: [
        p('After the noun, or after **sein / werden / bleiben**, an adjective has **no ending**. **Before a noun**, it always needs one.'),
        ex(['Der Kuchen ist **lecker**.', 'no ending'], ['der **leckere** Kuchen', 'ending'], ['Das Kölsch ist **kalt**.', 'no ending'], ['ein **kaltes** Kölsch', 'ending']),
        tip('The idea is simple: the gender and case must be shown **once**. If the article already shows it, the adjective takes a short ending (-e / -en). If not, the adjective shows it.'),
      ],
    },
    der: {
      title: 'After der, die, das',
      blocks: [
        p('After **der/die/das** (and dieser, jeder, welcher), the article already shows everything, so the adjective ends in **-e** or **-en**.'),
        table(['', 'masculine', 'feminine', 'neuter', 'plural'], ['Nominative', 'der gut**e** Wein', 'die gut**e** Suppe', 'das gut**e** Bier', 'die gut**en** Weine'], ['Accusative', 'den gut**en** Wein', 'die gut**e** Suppe', 'das gut**e** Bier', 'die gut**en** Weine'], ['Dative', 'dem gut**en** Wein', 'der gut**en** Suppe', 'dem gut**en** Bier', 'den gut**en** Weinen']),
        tip('Only five places take **-e**: the three nominative singulars, plus feminine and neuter accusative. Everything else is **-en**.'),
      ],
    },
    ein: {
      title: 'After ein, kein, mein…',
      blocks: [
        p('Where **ein** has no ending (masculine nominative, neuter nominative and accusative), the adjective shows the gender: **-er** for der words and **-es** for das words. Everywhere else, the endings are the same as after der/die/das.'),
        table(['', 'masculine', 'feminine', 'neuter', 'plural'], ['Nominative', 'ein gut**er** Wein', 'eine gut**e** Suppe', 'ein gut**es** Bier', 'keine gut**en** Weine'], ['Accusative', 'einen gut**en** Wein', 'eine gut**e** Suppe', 'ein gut**es** Bier', 'keine gut**en** Weine'], ['Dative', 'einem gut**en** Wein', 'einer gut**en** Suppe', 'einem gut**en** Bier', 'keinen gut**en** Weinen']),
      ],
    },
    none: {
      title: 'No article',
      blocks: [
        p('With no article at all, the adjective takes the ending the article **would** have had (der → -er, die → -e, das → -es, dem → -em…).'),
        table(['', 'masculine', 'feminine', 'neuter', 'plural'], ['Nominative', 'gut**er** Wein', 'gut**e** Suppe', 'gut**es** Bier', 'gut**e** Weine'], ['Accusative', 'gut**en** Wein', 'gut**e** Suppe', 'gut**es** Bier', 'gut**e** Weine'], ['Dative', 'gut**em** Wein', 'gut**er** Suppe', 'gut**em** Bier', 'gut**en** Weinen']),
        ex(['**Herzlichen** Glückwunsch!', 'accusative masculine (from “Ich wünsche dir…”)'], ['Mit **freundlichen** Grüßen', 'dative plural: the standard letter ending'], ['Ich trinke gern **schwarzen** Kaffee.', 'accusative masculine']),
      ],
    },
  },
  (q) => [
    q('ein', 'Das ist ein ___ Wein. (gut)', 'guter', ['gute', 'gutes', 'guten'], 'ein doesn’t show the gender, so the adjective does: der Wein → guter.'),
    q('der', 'Der ___ Kuchen ist von Oma. (lecker)', 'leckere', ['leckerer', 'leckeren', 'leckeres'], 'After “der” in the nominative → -e.'),
    q('ein', 'Ich trinke ein ___ Kölsch. (kalt)', 'kaltes', ['kalte', 'kalter', 'kalten'], 'das Kölsch, accusative after ein → kaltes.'),
    q('ein', 'Wir haben einen ___ Garten. (schön)', 'schönen', ['schöner', 'schöne', 'schönes'], '“einen” already shows masculine accusative → -en.'),
    q('der', 'Ich sehe den ___ Dom. (alt)', 'alten', ['alte', 'alter', 'altes'], 'After “den” → -en.'),
    q('ein', 'Sie wohnt in einer ___ Wohnung. (klein)', 'kleinen', ['kleine', 'kleiner', 'kleines'], 'Dative → always -en after an article.'),
    q('when', 'Der Kaffee ist ___ . (heiß)', 'heiß', ['heiße', 'heißen', 'heißes'], 'After “sein”, the adjective has no ending.'),
    q('none', '___ Glückwunsch zum Geburtstag! (herzlich)', 'Herzlichen', ['Herzlicher', 'Herzliche', 'Herzliches'], 'Short for “Ich wünsche dir herzlichen Glückwunsch”: masculine accusative with no article → -en.'),
    q('none', 'Ich trinke gern ___ Kaffee. (schwarz)', 'schwarzen', ['schwarzer', 'schwarze', 'schwarzes'], 'No article, masculine accusative (like “den”) → -en.'),
    q('none', 'Mit ___ Grüßen (freundlich): a letter ending', 'freundlichen', ['freundliche', 'freundlicher', 'freundlichem'], 'mit + dative plural, no article (like “den”) → -en.'),
    q('der', 'Ich spiele mit dem ___ Schläger. (neu)', 'neuen', ['neue', 'neuer', 'neuem'], 'After “dem” → -en.'),
    q('ein', 'Das ist eine ___ Idee! (toll)', 'tolle', ['toller', 'tolles', 'tollen'], 'Feminine nominative after eine → -e.'),
    q('der', 'Wo sind die ___ Gläser? (sauber)', 'sauberen', ['saubere', 'sauberer', 'sauberes'], 'Plural after “die” → -en.'),
    q('none', 'Wir essen heute ___ Fisch. (frisch)', 'frischen', ['frischer', 'frische', 'frisches'], 'No article, masculine accusative → -en.'),
    q('ein', 'Köln ist eine ___ Stadt. (schön)', 'schöne', ['schöner', 'schönes', 'schönen'], 'Feminine nominative after eine → -e.'),
  ],
);
