import type { Question, TopicId } from '../types';

function set(prefix: string) {
  let n = 0;
  return (prompt: string, answer: string, wrong: string[], explanation?: string): Question => ({
    id: `${prefix}-${++n}`,
    prompt,
    options: [answer, ...wrong],
    answer,
    ...(explanation ? { explanation } : {}),
  });
}

const s = (topic: TopicId) => set(`scenario-${topic}`);

/** Situational questions that mix into the topic quizzes alongside generated vocab questions. */
export const SCENARIOS: Record<TopicId, Question[]> = (() => {
  const fa = s('family');
  const fo = s('food');
  const st = s('smalltalk');
  const sp = s('sports');
  const wo = s('work');
  const da = s('daily');
  const tr = s('travel');
  const ko = s('koeln');
  return {
    family: [
      fa('You meet your partner’s father for the first time. What do you say?', 'Freut mich, Sie kennenzulernen.', ['Na, alles klar, Alter?', 'Tschüss, bis bald!', 'Wie geht’s dir, Kumpel?'],
        'Start formal with “Sie” until you’re offered “du”.'),
      fa('Your partner’s mum says: “Sag doch du zu mir.” What does she mean?', 'Please use the informal “du” with me.', ['Please say goodbye.', 'Please speak more slowly.', 'Please sit down.']),
      fa('Who is “die Schwester meiner Partnerin” to you (informally)?', 'meine Schwägerin', ['meine Schwiegermutter', 'meine Cousine', 'meine Nichte']),
      fa('Which question is formal?', 'Wie geht es Ihnen?', ['Wie geht’s dir?', 'Wie geht’s euch?', 'Alles gut bei dir?']),
      fa('Oma turns 80. What do you say?', 'Herzlichen Glückwunsch zum Geburtstag!', ['Gute Besserung!', 'Guten Appetit!', 'Gute Reise!']),
      fa('“Das ist mein Freund” most likely means…', 'This is my boyfriend.', ['This is a friend of mine.', 'This is my brother.', 'This is my colleague.'],
        'For a friend who is not your partner, say “ein Freund von mir”.'),
    ],
    food: [
      fo('Decline more cake and clearly say that you have eaten enough:', 'Nein danke, ich bin satt.', ['Nein danke, ich bin müde.', 'Ja, gerne!', 'Prost!'],
        '“Ich bin satt” clearly means full after eating. The colloquial “Ich bin voll” can also mean drunk, so “satt” is the safer choice.'),
      fo('Before starting the meal, everyone says:', 'Guten Appetit!', ['Prost!', 'Gute Besserung!', 'Gesundheit!']),
      fo('When clinking glasses in Germany you should…', 'look the other person in the eye', ['look at your glass', 'close your eyes', 'stay silent'],
        'Skipping eye contact is considered rude, and legend says it brings seven years of bad luck!'),
      fo('“Das schmeckt mir nicht” means…', 'I don’t like the taste of it.', ['I can’t smell it.', 'It’s not mine.', 'I’m not hungry.']),
      fo('“Kaffee und Kuchen” usually happens…', 'in the afternoon', ['at breakfast', 'late at night', 'only at Christmas']),
      fo('Best way to compliment the cook:', 'Das schmeckt super! Hast du das selbst gemacht?', ['Das ist okay.', 'Ich habe Hunger.', 'Die Rechnung, bitte.']),
    ],
    smalltalk: [
      st('You didn’t catch what someone said. Politely:', 'Wie bitte?', ['Was?!', 'Genau!', 'Toll!']),
      st('“Das ist mir egal” means…', 'I don’t mind / I don’t care.', ['That’s equal.', 'That’s illegal.', 'That’s amazing.']),
      st('The match got cancelled. React:', 'Schade!', ['Toll!', 'Prost!', 'Guten Appetit!']),
      st('Ask someone to slow down:', 'Kannst du bitte langsamer sprechen?', ['Kannst du bitte lauter sprechen?', 'Kannst du bitte schneller sprechen?', 'Kannst du bitte Englisch sprechen?']),
      st('“Ich spiele gern Golf” means…', 'I like playing golf.', ['I play golf badly.', 'I want to play golf.', 'I played golf.']),
    ],
    sports: [
      sp('Your father-in-law asks “Wie steht’s?” during the match. He wants to know…', 'the score', ['where you are standing', 'how you are', 'what time it is']),
      sp('“Es steht 1:1” means the match is currently…', 'a draw', ['over', 'in extra time', 'cancelled']),
      sp('Golf, the sport: which article?', 'das', ['der', 'die'], 'das Golf = the sport; der Golf = the gulf / the VW car.'),
      sp('“Der Ball ist rund” is a famous saying meaning…', 'anything can happen', ['football is boring', 'the ball is flat', 'we always win']),
      sp('In tennis, “Einstand” means…', 'deuce', ['advantage', 'love', 'set point']),
      sp('Which word is both a golf club AND a tennis racket?', 'der Schläger', ['der Ball', 'das Netz', 'das Loch']),
    ],
    work: [
      wo('“Was machst du beruflich?” is asking about your…', 'job', ['hobbies', 'family', 'weekend']),
      wo('How do you normally state your profession: “I’m a software developer”?', 'Ich bin Softwareentwickler.', ['Ich bist Softwareentwickler.', 'Ich habe Softwareentwickler.', 'Ich mache Softwareentwickler.'],
        'A bare profession after sein normally has no article. “Ich bin ein Softwareentwickler” can also be grammatical, especially with emphasis or qualification. The feminine form is “Softwareentwicklerin”.'),
      wo('A German “Chef” is your…', 'boss', ['cook', 'chief engineer', 'customer'], 'A cook is “der Koch”.'),
      wo('When do people say “Schönen Feierabend!”?', 'when leaving work for the day', ['on New Year’s Eve', 'at a party', 'in the morning']),
      wo('German keyboards are…', 'QWERTZ', ['QWERTY', 'AZERTY', 'DVORAK']),
      wo('A “Handy” is a…', 'mobile phone', ['handbag', 'useful tool', 'glove']),
    ],
    daily: [
      da('“Es ist halb drei” means it’s…', '2:30', ['3:30', '3:00', '2:15'], 'German counts “half TO” the next hour.'),
      da('“Viertel vor neun” is…', '8:45', ['9:15', '9:45', '8:15']),
      da('“morgen” (lowercase) means…', 'tomorrow', ['morning', 'yesterday', 'tonight']),
      da('“I get up at 7.” Choose the neutral main-clause word order.', 'Ich stehe um 7 Uhr auf.', ['Ich aufstehe um 7 Uhr.', 'Ich um 7 Uhr stehe auf.', 'Ich um 7 Uhr aufstehe.'], 'The conjugated verb is in position 2, and the separable prefix comes at the end.'),
      da('“Es regnet” means…', 'It’s raining.', ['It’s snowing.', 'It’s windy.', 'It’s sunny.']),
    ],
    travel: [
      tr('“Der Zug hat Verspätung” means the train is…', 'delayed', ['cancelled', 'early', 'full']),
      tr('“Ich verstehe nur Bahnhof” means…', 'It’s all Greek to me.', ['I only understand trains.', 'I’m at the station.', 'I need a ticket.']),
      tr('“Gleis 7” is…', 'platform 7', ['carriage 7', 'seat 7', 'train number 7']),
      tr('Ask the way to the cathedral:', 'Wie komme ich zum Dom?', ['Wo wohnt der Dom?', 'Wann kommt der Dom?', 'Was kostet der Dom?']),
      tr('“umsteigen” means…', 'to change trains', ['to get off', 'to stand up', 'to climb']),
    ],
    koeln: [
      ko('How do you say “We celebrate carnival” in standard German?', 'Wir feiern Karneval.', ['Wir feiern Weihnachten.', 'Wir spielen Fußball.', 'Wir besuchen den Dom.']),
      ko('In a Brauhaus, how do you signal to the waiter that you do not want another Kölsch?', 'Put your beer mat on top of your glass', ['Raise your hand', 'Turn your glass upside down', 'Just say nothing'],
        'Otherwise a fresh Stange keeps arriving!'),
      ko('Order a bread roll with cheese politely:', 'Ich hätte gern ein Käsebrötchen.', ['Ich hätte gern ein Hähnchen.', 'Die Rechnung, bitte.', 'Ich bin satt.']),
      ko('The “Kellner” is…', 'the waiter', ['the cathedral’s bell', 'a type of sausage', 'the FC mascot']),
      ko('Ask “Would you like something to drink?”:', 'Möchtest du etwas trinken?', ['Möchtest du etwas essen?', 'Wo ist der Bahnhof?', 'Wie spät ist es?']),
      ko('Carnival season officially begins on…', '11.11. at 11:11', ['1st January', 'Rosenmontag', 'Easter Monday']),
      ko('Kölsch is served in a tall thin glass called a…', 'Stange', ['Maß', 'Krug', 'Tasse'], 'A Maß is a one-litre serving of beer, common in Bavaria. A Kölsch glass usually holds 0.2 litres.'),
      ko('The 1. FC Köln mascot is…', 'a billy goat called Hennes', ['a lion called Leo', 'an eagle called Adler', 'a bear called Bruno']),
      ko('At Weiberfastnacht, women traditionally…', 'cut off men’s ties', ['bake cakes', 'paint the cathedral', 'sing the national anthem']),
    ],
  };
})();

