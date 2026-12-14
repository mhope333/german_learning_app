import type { GrammarSet, Question, TopicId } from '../types';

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

const DDD = (answer: 'der' | 'die' | 'das') => ['der', 'die', 'das'].filter((a) => a !== answer);

const a = set('articles');
const p = set('present');
const c = set('cases');
const m = set('modals');
const pf = set('perfekt');
const w = set('wordorder');

export const GRAMMAR_SETS: GrammarSet[] = [
  {
    id: 'articles',
    name: 'Der, die, das: the patterns',
    emoji: '🎨',
    description: 'Endings that give away the gender of a noun.',
    questions: [
      a('___ Zeitung (newspaper)', 'die', DDD('die'), 'Nouns formed with the suffix -ung are feminine. Not every word ending in these letters has that suffix: der Sprung.'),
      a('___ Mädchen (girl)', 'das', DDD('das'), 'Diminutives formed with -chen or -lein are neuter, even “girl”! Compare der Kuchen, which is not a diminutive.'),
      a('___ Freundschaft (friendship)', 'die', DDD('die'), 'Nouns formed with the suffix -schaft are feminine.'),
      a('___ Gesundheit (health)', 'die', DDD('die'), 'Nouns formed with the suffixes -heit and -keit are feminine.'),
      a('___ Information', 'die', DDD('die'), '-ion is (almost) always feminine.'),
      a('___ Universität', 'die', DDD('die'), '-tät is always feminine.'),
      a('___ Montag', 'der', DDD('der'), 'Days, months and seasons are masculine.'),
      a('___ Herbst (autumn)', 'der', DDD('der'), 'Seasons are masculine.'),
      a('___ Bäckerei (bakery)', 'die', DDD('die'), '-ei is feminine.'),
      a('___ Lehrer (teacher)', 'der', DDD('der'), 'Lehrer is the masculine form; the feminine form is die Lehrerin.'),
      a('___ Studium', 'das', DDD('das'), 'Many loanwords ending in -um are neuter, including das Studium. This is not a rule for every word: der Irrtum.'),
      a('___ Möglichkeit (possibility)', 'die', DDD('die'), '-keit is always feminine.'),
      a('___ Frühling (spring)', 'der', DDD('der'), '-ling is masculine (and seasons are masculine).'),
      a('Which definite article is used for all plural nouns in the nominative?', 'die', DDD('die'), 'The nominative plural definite article is “die”, regardless of the singular gender.'),
      a('___ Fußballspiel (football match)', 'das', DDD('das'), 'Compound nouns take the gender of the LAST part: das Spiel.'),
    ],
  },
  {
    id: 'present',
    name: 'Present tense verbs',
    emoji: '🔤',
    description: 'Conjugation, including the sneaky vowel-change verbs.',
    questions: [
      p('Du ___ gern Tennis. (spielen)', 'spielst', ['spielt', 'spiele', 'spielen'], 'du → -st'),
      p('Er ___ nach Köln. (fahren)', 'fährt', ['fahrt', 'fährst', 'fahren'], 'fahren changes a → ä for du and er/sie/es.'),
      p('Ich ___ Engländer. (sein)', 'bin', ['bist', 'ist', 'sind']),
      p('Ihr ___ sehr nett. (sein)', 'seid', ['sind', 'seit', 'ist'], 'ihr seid (not “seit”, which means “since”).'),
      p('Sie (she) ___ ein Buch. (lesen)', 'liest', ['lest', 'lesst', 'lesen'], 'lesen changes e → ie: du liest, sie liest.'),
      p('Du ___ zu viel Kuchen! (essen)', 'isst', ['esst', 'esse', 'isse'], 'essen changes e → i: du isst, er isst.'),
      p('Mein Schwiegervater ___ kein Englisch. (sprechen)', 'spricht', ['sprecht', 'sprechst', 'sprechen'], 'sprechen: e → i.'),
      p('Was ___ du am Wochenende? (machen)', 'machst', ['macht', 'mache', 'machen']),
      p('Er ___ im Büro. (arbeiten)', 'arbeitet', ['arbeit', 'arbeitst', 'arbeiten'], 'Stems ending in -t add an extra -e-: er arbeitet.'),
      p('Ich ___ es nicht. (wissen)', 'weiß', ['wisse', 'weißt', 'wissen'], 'wissen is irregular: ich weiß, du weißt, er weiß.'),
      p('___ du noch ein Stück? (nehmen)', 'Nimmst', ['Nehmst', 'Nimmt', 'Nehmt'], 'nehmen: du nimmst, er nimmt.'),
      p('Wir ___ Hunger. (haben)', 'haben', ['habt', 'hat', 'hast']),
      p('Du ___ zu lange! (schlafen)', 'schläfst', ['schlafst', 'schläft', 'schlaft'], 'schlafen: a → ä for du/er.'),
    ],
  },
  {
    id: 'cases',
    name: 'Accusative & dative',
    emoji: '🎯',
    description: 'den/dem/einen/einem: the bits that change.',
    questions: [
      c('Ich habe ___ Bruder.', 'einen', ['ein', 'einem', 'eine'], 'haben + accusative; masculine ein → einen.'),
      c('Ich sehe ___ Schiedsrichter.', 'den', ['der', 'dem', 'des'], 'Accusative masculine: der → den.'),
      c('Das Geschenk ist für ___ Mutter.', 'meine', ['meiner', 'meinen', 'meinem'], 'für + accusative; feminine stays “meine”.'),
      c('Ich fahre mit ___ Zug.', 'dem', ['den', 'der', 'das'], 'mit always takes the dative; masculine → dem.'),
      c('Ich gebe ___ Oma ein Geschenk.', 'meiner', ['meine', 'meinem', 'meinen'], 'Indirect object = dative; feminine → meiner.'),
      c('Wir trinken ___ Kaffee.', 'einen', ['ein', 'einem', 'eine'], 'Direct object, masculine → einen.'),
      c('Ich wohne bei ___ Eltern.', 'meinen', ['meine', 'meiner', 'meinem'], 'bei + dative; plural → meinen (+ -n on the noun if possible).'),
      c('Nach ___ Spiel gehen wir ins Brauhaus.', 'dem', ['das', 'den', 'der'], 'nach + dative; neuter das → dem.'),
      c('Kannst du ___ helfen? (ich)', 'mir', ['mich', 'ich', 'mein'], 'helfen takes the dative: mir, dir, ihm …'),
      c('Wie geht es ___ ? (Sie, formal)', 'Ihnen', ['Sie', 'Ihr', 'Ihre'], 'Dative of Sie = Ihnen.'),
      c('Ich liebe ___ . (du)', 'dich', ['dir', 'du', 'dein'], 'lieben takes the accusative: mich, dich …'),
      c('Er spielt mit ___ Freunden Fußball.', 'seinen', ['seine', 'seiner', 'seinem'], 'mit + dative plural → seinen Freunden.'),
      c('Es gibt ___ Problem.', 'kein', ['keinen', 'keine', 'keinem'], '“es gibt” + accusative; neuter stays “kein”.'),
    ],
  },
  {
    id: 'modals',
    name: 'Modal verbs',
    emoji: '🧩',
    description: 'können, müssen, wollen, dürfen, mögen/möchten, sollen.',
    questions: [
      m('Ich ___ ein Kölsch, bitte. (would like)', 'möchte', ['mag', 'muss', 'will'], '“möchte” is the polite “would like”.'),
      m('___ ich helfen? (können)', 'Kann', ['Können', 'Kannst', 'Könnt'], 'können: ich kann. “Kann ich helfen?” means “Can I help?”'),
      m('Du ___ den Kuchen probieren! (must)', 'musst', ['muss', 'müsst', 'müssen']),
      m('Wir ___ heute Fußball spielen. (want)', 'wollen', ['wollt', 'will', 'willst']),
      m('Hier ___ man nicht rauchen. (allowed)', 'darf', ['muss', 'kann', 'will'], 'dürfen = to be allowed. “nicht dürfen” = must not.'),
      m('Ich ___ keinen Fisch. (like)', 'mag', ['möchte', 'mögen', 'magst']),
      m('“Du musst nicht kommen” means…', 'You don’t have to come.', ['You must not come.', 'You can’t come.', 'You won’t come.'],
        'Careful! “nicht müssen” = don’t have to. “Must not” = “nicht dürfen”.'),
      m('Which sentence uses the usual neutral word order with a modal verb?', 'Ich kann gut Tennis spielen.', ['Ich kann spielen gut Tennis.', 'Ich spielen kann gut Tennis.', 'Ich kann gut spielen Tennis.'],
        'In a neutral declarative main clause, the conjugated modal is in position 2 and the infinitive comes at the end.'),
      m('Er ___ am Sonntag arbeiten. (has to)', 'muss', ['musst', 'müssen', 'mussen']),
      m('___ du mitkommen? (want)', 'Willst', ['Wollst', 'Will', 'Wollt'], 'wollen: ich will, du willst, er will.'),
      m('Du ___ die Hausaufgaben machen. (should)', 'sollst', ['sollt', 'soll', 'sollen']),
    ],
  },
  {
    id: 'perfekt',
    name: 'Perfekt (past tense)',
    emoji: '⏪',
    description: 'haben or sein + past participle: how Germans talk about the past.',
    questions: [
      pf('Ich ___ gestern Golf gespielt.', 'habe', ['bin', 'hat', 'war']),
      pf('Wir ___ nach Köln gefahren.', 'sind', ['haben', 'hatten', 'seid'], 'fahren uses sein here because it describes travelling to a destination.'),
      pf('Er ___ ein Tor geschossen.', 'hat', ['ist', 'habe', 'hast']),
      pf('Ich bin um 7 Uhr ___ . (aufstehen)', 'aufgestanden', ['geaufstanden', 'aufgesteht', 'aufstehen'], 'Here ge- goes between the separable prefix and the participle stem: auf-ge-standen.'),
      pf('Hast du gut ___ ? (schlafen)', 'geschlafen', ['geschlaft', 'geschläft', 'schlafen']),
      pf('Wir haben Pizza ___ . (essen)', 'gegessen', ['geesst', 'gegesst', 'geessen'], 'Irregular: essen → gegessen.'),
      pf('Was hast du am Wochenende ___ ? (machen)', 'gemacht', ['gemachen', 'macht', 'gemachte']),
      pf('Der FC hat 2:1 ___ ! (gewinnen)', 'gewonnen', ['gewinnt', 'gegewinnen', 'gewinnen'], 'Verbs with inseparable, unstressed prefixes such as ge-, be- and ver- do not add a participle ge-.'),
      pf('Ich ___ zu Hause geblieben.', 'bin', ['habe', 'hat', 'ist'], 'bleiben uses sein, even though there’s no movement.'),
      pf('Sie hat einen Kuchen ___ . (backen)', 'gebacken', ['backte', 'gebäckt', 'backen']),
      pf('Ich habe den Code ___ . (testen)', 'getestet', ['getestt', 'testet', 'getesten']),
      pf('Ich habe Informatik ___ . (studieren)', 'studiert', ['gestudiert', 'gestudieren', 'studieren'], '-ieren verbs never take ge-.'),
      pf('Wann ___ du angekommen?', 'bist', ['hast', 'ist', 'bin']),
    ],
  },
  {
    id: 'wordorder',
    name: 'Word order',
    emoji: '🔀',
    description: 'Verb second, verb last, and where everything else goes.',
    questions: [
      w('“Tomorrow I play golf.”', 'Morgen spiele ich Golf.', ['Morgen ich spiele Golf.', 'Ich morgen spiele Golf.', 'Morgen ich Golf spiele.'],
        'In a declarative main clause, the conjugated verb is in position 2. If you start with “Morgen”, the subject comes after the verb.'),
      w('“At the weekend we’re visiting my parents.”', 'Am Wochenende besuchen wir meine Eltern.', ['Am Wochenende wir besuchen meine Eltern.', 'Am Wochenende meine Eltern wir besuchen.', 'Wir am Wochenende meine Eltern besuchen.']),
      w('“I’m learning German because my partner is German.”', 'Ich lerne Deutsch, weil meine Partnerin Deutsche ist.', ['Ich lerne Deutsch, weil meine Partnerin ist Deutsche.', 'Ich lerne Deutsch, weil ist meine Partnerin Deutsche.', 'Ich Deutsch lerne, weil meine Partnerin Deutsche ist.'],
        '“weil” sends the verb to the end of its clause.'),
      w('“I know that you like football.”', 'Ich weiß, dass du Fußball magst.', ['Ich weiß, dass du magst Fußball.', 'Ich weiß, dass magst du Fußball.', 'Ich weiß, du dass Fußball magst.'], '“dass” also sends the verb to the end.'),
      w('Form a neutral yes/no question: “Do you play tennis?”', 'Spielst du Tennis?', ['Du spielst Tennis?', 'Tennis spielst du?', 'Du Tennis spielst?'], 'Neutral yes/no questions put the conjugated verb first. “Du spielst Tennis?” can also be grammatical as an echo or confirmation question, but that is not the form asked for here.'),
      w('“I’ll call you tomorrow.” (anrufen)', 'Ich rufe dich morgen an.', ['Ich anrufe dich morgen.', 'Ich rufe an dich morgen.', 'Ich dich morgen anrufe.'], 'Separable verbs: the prefix goes to the end.'),
      w('“We played football yesterday.”', 'Wir haben gestern Fußball gespielt.', ['Wir haben gespielt gestern Fußball.', 'Wir gestern haben Fußball gespielt.', 'Wir haben gestern gespielt Fußball.'], 'Perfekt: haben/sein in position 2, participle at the end.'),
      w('“I’m going to Cologne by train tomorrow.” Choose the neutral time–manner–place order.', 'Ich fahre morgen mit dem Zug nach Köln.', ['Ich fahre nach Köln mit dem Zug morgen.', 'Ich fahre mit dem Zug nach Köln morgen.', 'Ich fahre nach Köln morgen mit dem Zug.'],
        'The usual neutral order here is time (morgen), manner (mit dem Zug), place/destination (nach Köln). Other orders can be grammatical with different emphasis. TeKaMoLo also includes cause/reason between time and manner.'),
      w('“Then we’ll go home.”', 'Dann gehen wir nach Hause.', ['Dann wir gehen nach Hause.', 'Dann wir nach Hause gehen.', 'Dann nach Hause wir gehen.']),
      w('“I would like to go to the Brauhaus tonight.”', 'Ich möchte heute Abend ins Brauhaus gehen.', ['Ich möchte gehen heute Abend ins Brauhaus.', 'Ich möchte heute Abend gehen ins Brauhaus.', 'Ich heute Abend möchte ins Brauhaus gehen.']),
    ],
  },
];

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

export const grammarSetById = (id: string) => GRAMMAR_SETS.find((g) => g.id === id);
