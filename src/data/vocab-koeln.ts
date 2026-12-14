import { deck } from './deck';

const { noun, adj, phrase, other } = deck('koeln');

export const koeln = [
  // Places & identity
  noun('Dom', 'm', 'Dome', 'cathedral', { ex: ['Der Kölner Dom ist riesig.', 'Cologne Cathedral is huge.'] }),
  noun('Rhein', 'm', '', 'the Rhine'),
  other('Köln', 'Cologne'),
  noun('Viertel', 'n', 'Viertel', 'neighbourhood, quarter', { level: 'A2', ex: ['Ich wohne in diesem Viertel.', 'I live in this neighbourhood.'] }),
  phrase('Ich komme aus Köln.', 'I come from Cologne.'),

  // Karneval
  noun('Karneval', 'm', '', 'carnival', { note: 'Often called “die fünfte Jahreszeit” (the fifth season).' }),
  phrase('Wir feiern Karneval.', 'We celebrate carnival.'),
  noun('Umzug', 'm', 'Umzüge', 'parade, procession', { level: 'A2', ex: ['Der Umzug beginnt um elf Uhr.', 'The parade starts at eleven.'] }),
  noun('Süßigkeit', 'f', 'Süßigkeiten', 'sweet, piece of candy', { note: 'Sweets are thrown from floats during the carnival parade.' }),
  noun('Kuss', 'm', 'Küsse', 'kiss', { level: 'A2' }),
  noun('Kostüm', 'n', 'Kostüme', 'costume'),
  noun('Rosenmontag', 'm', 'Rosenmontage', 'Rose Monday (main carnival parade day)', { level: 'A2' }),
  noun('Weiberfastnacht', 'f', '', 'Women’s carnival day (Thursday before Rosenmontag)', {
    level: 'A2',
    note: 'Women cut off men’s ties, so don’t wear your best tie!',
  }),
  phrase('Die Karnevalssaison beginnt im November.', 'The carnival season starts in November.', { level: 'A2', note: 'In Cologne, it starts at 11:11 am on 11 November.' }),

  // Kölsch beer culture
  noun('Kölsch', 'n', '', 'Kölsch beer (a beer from Cologne)', { note: 'Here “Kölsch” names the beer, not the dialect. This deck teaches standard German.' }),
  noun('Brauhaus', 'n', 'Brauhäuser', 'brewhouse, brewpub'),
  noun('Kellner', 'm', 'Kellner', 'waiter', { ex: ['Der Kellner bringt ein Glas Wasser.', 'The waiter brings a glass of water.'] }),
  noun('Stange', 'f', 'Stangen', 'the tall, thin 0.2 l Kölsch glass', { level: 'A2' }),
  noun('Kranz', 'm', 'Kränze', 'round tray for carrying Kölsch glasses (lit. “wreath”)', { level: 'A2' }),
  noun('Bierdeckel', 'm', 'Bierdeckel', 'beer mat, coaster', {
    note: 'Put it on top of your glass in a Cologne brewhouse to show that you do not want another beer.',
  }),

  // Food
  noun('Käsebrötchen', 'n', 'Käsebrötchen', 'bread roll with cheese', { level: 'A2' }),
  noun('Kartoffelpüree', 'n', '', 'mashed potatoes', { level: 'A2' }),
  noun('Blutwurst', 'f', 'Blutwürste', 'black pudding, blood sausage', { level: 'A2' }),

  // 1. FC Köln
  other('1. FC Köln', 'Cologne’s football club', { note: 'FC stands for Fußballclub.' }),
  noun('Geißbock', 'm', 'Geißböcke', 'billy goat', { level: 'A2', note: 'The FC’s mascot is a live goat called Hennes; the team are “die Geißböcke”.' }),

  // Standard German for everyday conversations
  adj('gut', 'good'),
  other('nicht', 'not'),
  other('was', 'what'),
  phrase('Auf Wiedersehen!', 'Goodbye!'),

  phrase('Es ist, wie es ist.', 'It is what it is.', { level: 'A2' }),
  phrase('Wir treffen uns am Dom.', 'We are meeting at the cathedral.', { level: 'A2' }),
  phrase('Bisher ist alles gut gegangen.', 'Everything has gone well so far.', { level: 'A2' }),
  phrase('Die Altstadt liegt am Rhein.', 'The old town is on the Rhine.', { level: 'A2' }),
  phrase('Wir gehen heute ins Museum.', 'We are going to the museum today.'),
  phrase('Was möchtest du machen?', 'What would you like to do?'),
  phrase('Möchtest du etwas trinken?', 'Would you like something to drink?'),
  phrase('Jeder Mensch ist anders.', 'Every person is different.', { level: 'A2' }),
  phrase('Der Dom steht in Köln.', 'The cathedral is in Cologne.'),
];
