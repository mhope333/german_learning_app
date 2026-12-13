import { deck } from './deck';

const { noun, phrase, other } = deck('koeln');

export const koeln = [
  // Places & identity
  noun('Dom', 'm', 'Dome', 'cathedral', { ex: ['Der Kölner Dom ist riesig.', 'Cologne Cathedral is huge.'] }),
  noun('Rhein', 'm', '', 'the Rhine'),
  other('Kölle', 'Cologne (in Kölsch dialect)', { note: 'Standard German: Köln.' }),
  other('Veedel', 'neighbourhood, quarter (Kölsch)', { level: 'A2', note: 'Standard German: das Viertel.' }),
  phrase('Kölsche Jung', 'Cologne lad / born-and-bred Cologne guy', { level: 'A2', note: 'Also a famous song by the band Brings.' }),

  // Karneval
  noun('Karneval', 'm', '', 'carnival', { note: 'In Kölsch: “Fastelovend”. Called “die fünfte Jahreszeit” (the fifth season).' }),
  phrase('Kölle Alaaf!', 'Hooray for Cologne! (carnival cheer)', {
    note: 'Never shout “Helau” in Cologne. That’s the cheer in Düsseldorf and Mainz!',
  }),
  noun('Jeck', 'm', 'Jecken', 'carnival reveller; (lovable) fool', { level: 'A2' }),
  noun('Kamelle', 'pl', '', 'sweets thrown from carnival floats (Kölsch)', { note: 'Shout “Kamelle!” at the Rosenmontag parade.' }),
  noun('Bützchen', 'n', 'Bützchen', 'little kiss (Rhenish)', { level: 'A2', note: 'In Kölsch: “Bützje”. Handed out freely at Karneval.' }),
  noun('Kostüm', 'n', 'Kostüme', 'costume'),
  noun('Rosenmontag', 'm', 'Rosenmontage', 'Rose Monday (main carnival parade day)', { level: 'A2' }),
  noun('Weiberfastnacht', 'f', '', 'Women’s carnival day (Thursday before Rosenmontag)', {
    level: 'A2',
    note: 'Women cut off men’s ties, so don’t wear your best tie!',
  }),
  phrase('der Elfte im Elften', 'the 11th of November, start of carnival season', { level: 'A2', note: 'It starts at 11:11 am on 11.11.' }),

  // Kölsch beer culture
  noun('Kölsch', 'n', '', 'Kölsch (Cologne beer; also the dialect)', { note: '“The only language you can drink.”' }),
  noun('Brauhaus', 'n', 'Brauhäuser', 'brewhouse, brewpub'),
  noun('Köbes', 'm', '', 'waiter in a Cologne brewhouse', { level: 'A2', note: 'Famous for being blunt. They’ll keep bringing Kölsch until you stop them.' }),
  noun('Stange', 'f', 'Stangen', 'the tall, thin 0.2 l Kölsch glass', { level: 'A2' }),
  noun('Kranz', 'm', 'Kränze', 'round tray for carrying Kölsch glasses (lit. “wreath”)', { level: 'A2' }),
  noun('Bierdeckel', 'm', 'Bierdeckel', 'beer mat, coaster', {
    note: 'Put it on top of your glass to tell the Köbes: no more!',
  }),

  // Food
  phrase('Halve Hahn', 'rye roll with cheese, mustard and onions', {
    level: 'A2',
    note: 'Literally “half a chicken”, but there is no chicken in it!',
  }),
  phrase('Himmel un Ääd', 'mash with apple, black pudding & onions', {
    level: 'A2',
    note: 'Literally “heaven and earth”: apples from the tree (heaven) and potatoes from the ground (earth).',
  }),
  other('Flönz', 'black pudding (Kölsch)', { level: 'A2', note: 'Standard German: Blutwurst.' }),

  // 1. FC Köln
  phrase('der Effzeh', '1. FC Köln (nickname)', { note: 'From how “FC” is pronounced.' }),
  noun('Geißbock', 'm', 'Geißböcke', 'billy goat', { level: 'A2', note: 'The FC’s mascot is a live goat called Hennes; the team are “die Geißböcke”.' }),

  // Dialect words
  other('jot', 'good (Kölsch)', { note: 'Standard German: gut.' }),
  other('nit', 'not (Kölsch)', { note: 'Standard German: nicht.' }),
  other('wat', 'what (Kölsch)', { note: 'Standard German: was.' }),
  phrase('Tschö!', 'Bye! (Rhineland)', { note: 'Often “Tschö mit ö!”' }),

  // Das Rheinische Grundgesetz
  phrase('Et es wie et es.', 'It is what it is.', { level: 'A2', note: 'Rhenish “Grundgesetz” Article 1. Standard: Es ist, wie es ist.' }),
  phrase('Et kütt wie et kütt.', 'What will be, will be.', { level: 'A2', note: 'Article 2. Standard: Es kommt, wie es kommt.' }),
  phrase('Et hätt noch emmer joot jejange.', 'It’s always turned out fine so far.', {
    level: 'A2',
    note: 'Article 3. Standard: Es ist bisher noch immer gut gegangen.',
  }),
  phrase('Wat fott es, es fott.', 'What’s gone is gone.', { level: 'A2', note: 'Article 4. Standard: Was fort ist, ist fort.' }),
  phrase('Et bliev nix wie et wor.', 'Nothing stays the way it was.', { level: 'A2', note: 'Article 5. Standard: Es bleibt nichts, wie es war.' }),
  phrase('Wat wellste maache?', 'What can you do?', { level: 'A2', note: 'Article 7. Standard: Was willst du machen?' }),
  phrase('Drinks de ejne met?', 'Will you have a drink with us?', { level: 'A2', note: 'Article 10. Standard: Trinkst du einen mit?' }),
  phrase('Jede Jeck es anders.', 'Everyone is different (in their own crazy way).', {
    level: 'A2',
    note: 'Standard: Jeder Narr ist anders. Take people as they are.',
  }),
  phrase('Mer losse d’r Dom en Kölle.', 'We’ll leave the cathedral in Cologne.', {
    level: 'A2',
    note: 'Famous carnival song by the Bläck Fööss. Everyone will sing along.',
  }),
];
