import type { FillSet } from '../../types';
import { defineFill } from './define';

// Typed answers accept every grammatical form, so each hint must point at exactly one answer.

const cases = defineFill(
  { id: 'cases', name: 'Cases: der/den/dem', emoji: '🎯', level: 'A1', description: 'Type the right article or ending for nominative, accusative and dative.' },
  (f) => [
    f('acc', 'Ich sehe ___ Schiedsrichter.', 'der Schiedsrichter, accusative', 'den', 'Masculine accusative: der → den.', 'I see the referee.'),
    f('indefinite', 'Ich habe ___ Bruder.', 'ein + Bruder, accusative', 'einen', 'Masculine accusative: ein → einen.', 'I have a brother.'),
    f('dat', 'Ich helfe ___ Mutter.', 'die Mutter, dative', 'der', 'helfen takes the dative. Feminine dative: die → der.', 'I help the mother.'),
    f('dat', 'Er gibt ___ Kind ein Eis.', 'das Kind, dative', 'dem', 'Neuter dative: das → dem.', 'He gives the child an ice cream.'),
    f('acc', 'Wir kaufen ___ Kuchen.', 'der Kuchen, accusative', 'den', undefined, 'We buy the cake.'),
    f('dat', 'Ich fahre mit ___ Bus.', 'der Bus, dative (after mit)', 'dem', 'mit always takes the dative.', 'I go by bus.'),
    f('indefinite', 'Das ist ___ Geschenk für meine Schwester.', 'ein + Geschenk, nominative', 'ein', 'Neuter nominative: ein, with no ending.', 'This is a present for my sister.'),
    f('indefinite', 'Ich kaufe ___ Torte.', 'ein + Torte, accusative', 'eine', 'Feminine: ein → eine in the nominative and the accusative.', 'I buy a gateau.'),
    f('dat', 'Ich wohne bei ___ Eltern.', 'die Eltern, dative (after bei)', 'den', 'bei takes the dative. Dative plural: die → den.', 'I live with my parents.'),
    f('indefinite', 'Ich schenke ___ Vater ein Buch.', 'mein + Vater, dative', 'meinem', 'Masculine dative: mein → meinem.', 'I give my father a book.'),
    f('dat', 'Ich danke ___ Gastgeberin.', 'die Gastgeberin, dative', 'der', 'danken takes the dative.', 'I thank the hostess.'),
    f('acc', 'Wir gehen durch ___ Park.', 'der Park, accusative (after durch)', 'den', 'durch always takes the accusative.', 'We walk through the park.'),
  ],
);

const present = defineFill(
  { id: 'present', name: 'Present tense', emoji: '⏱️', level: 'A1', description: 'Conjugate the verb for the person in brackets.' },
  (f) => [
    f('endings', 'Ich ___ in Köln.', 'wohnen, ich', 'wohne', undefined, 'I live in Cologne.'),
    f('endings', 'Du ___ gern Kölsch.', 'trinken, du', 'trinkst', undefined, 'You like drinking Kölsch.'),
    f('stem', 'Er ___ im Büro.', 'arbeiten, er', 'arbeitet', 'Stems ending in -t add an extra e: er arbeitet.', 'He works in the office.'),
    f('vowel', 'Du ___ nach Bonn.', 'fahren, du', 'fährst', 'fahren: a → ä for du and er/sie/es.', 'You drive to Bonn.'),
    f('vowel', 'Sie ___ gern Fisch.', 'essen, sie (she)', 'isst', 'essen: e → i, and the stem ends in s, so only a single t is added.', 'She likes eating fish.'),
    f('irregular', 'Du ___ sehr nett.', 'sein, du', 'bist', undefined, 'You are very nice.'),
    f('irregular', 'Ich ___ einen Hund.', 'haben, ich', 'habe', undefined, 'I have a dog.'),
    f('endings', 'Er ___ gut Golf.', 'spielen, er', 'spielt', undefined, 'He plays golf well.'),
    f('endings', 'Ihr ___ heute spät.', 'kommen, ihr', 'kommt', undefined, 'You (all) come late today.'),
    f('vowel', 'Du ___ mir bitte.', 'helfen, du', 'hilfst', 'helfen: e → i.', 'Please help me.'),
    f('vowel', 'Er ___ ein Buch.', 'lesen, er', 'liest', 'lesen: e → ie.', 'He is reading a book.'),
    f('stem', 'Du ___ Alex, oder?', 'heißen, du', 'heißt', 'After an s-sound, the du ending is just -t.', 'Your name is Alex, right?'),
    f('stem', 'Es ___ heute Abend.', 'regnen, es', 'regnet', 'Stems ending in -gn add an extra e.', 'It is raining this evening.'),
  ],
);

const modals = defineFill(
  { id: 'modals', name: 'Modal verbs', emoji: '🧩', level: 'A1', description: 'Conjugate können, müssen, wollen, dürfen, sollen, mögen and möchten.' },
  (f) => [
    f('meanings', 'Ich ___ ein Kölsch, bitte.', 'möchten, ich', 'möchte', 'möchte is the polite “would like”.', 'I would like a Kölsch, please.'),
    f('forms', '___ ich Ihnen helfen?', 'können, ich', 'Kann', 'ich and er/sie/es have no ending: ich kann.', 'Can I help you?'),
    f('forms', 'Du ___ den Kuchen probieren!', 'müssen, du', 'musst', undefined, 'You have to try the cake!'),
    f('forms', 'Er ___ heute Fußball spielen.', 'wollen, er', 'will', 'Er will means “he wants”.', 'He wants to play football today.'),
    f('meanings', 'Hier ___ man nicht parken.', 'dürfen, man', 'darf', 'nicht dürfen = must not.', 'You are not allowed to park here.'),
    f('forms', 'Ihr ___ pünktlich sein.', 'sollen, ihr', 'sollt', undefined, 'You (all) should be on time.'),
    f('meanings', 'Ich ___ keinen Fisch.', 'mögen, ich', 'mag', 'mögen: ich mag, du magst.', 'I don’t like fish.'),
    f('forms', 'Er ___ am Sonntag arbeiten.', 'müssen, er', 'muss', undefined, 'He has to work on Sunday.'),
    f('forms', '___ du mitkommen?', 'wollen, du', 'Willst', 'wollen: ich will, du willst.', 'Do you want to come along?'),
    f('position', 'Ich kann nicht kommen, weil ich arbeiten ___.', 'müssen, ich', 'muss', 'In a weil-clause, the conjugated modal goes at the very end.', 'I can’t come because I have to work.'),
    f('forms', 'Du ___ sehr gut kochen.', 'können, du', 'kannst', undefined, 'You can cook very well.'),
    f('forms', 'Wir ___ heute nicht kommen.', 'können, wir', 'können', undefined, 'We can’t come today.'),
  ],
);

const perfekt = defineFill(
  { id: 'perfekt', name: 'Perfekt (past tense)', emoji: '⏪', level: 'A2', description: 'Type the past participle, or choose haben or sein.' },
  (f) => [
    f('regular', 'Ich habe gestern Fußball ___.', 'spielen, participle', 'gespielt', 'Regular verbs: ge- + stem + -t.', 'I played football yesterday.'),
    f('irregular', 'Wir haben Kuchen ___.', 'essen, participle', 'gegessen', 'Irregular verbs: ge- + stem + -en.', 'We ate cake.'),
    f('habensein', 'Ich bin nach Köln ___.', 'fahren, participle', 'gefahren', 'Movement verbs use sein: ich bin gefahren.', 'I drove to Cologne.'),
    f('irregular', 'Er hat ein Buch ___.', 'lesen, participle', 'gelesen', undefined, 'He read a book.'),
    f('regular', 'Hast du das selbst ___?', 'machen, participle', 'gemacht', undefined, 'Did you make this yourself?'),
    f('irregular', 'Sie hat den Kuchen ___.', 'backen, participle', 'gebacken', undefined, 'She baked the cake.'),
    f('prefixes', 'Ich habe meine Eltern ___.', 'besuchen, participle', 'besucht', 'Verbs starting with be-, ge-, ver-, er-, ent- or zer- get no extra ge-.', 'I visited my parents.'),
    f('prefixes', 'Wir haben den Zug ___.', 'verpassen, participle', 'verpasst', 'ver- is an inseparable prefix, so no ge-.', 'We missed the train.'),
    f('prefixes', 'Er hat mich gestern ___.', 'anrufen, participle', 'angerufen', 'Separable verbs put ge- in the middle: an-ge-rufen.', 'He called me yesterday.'),
    f('irregular', 'Ich habe dich gestern ___.', 'sehen, participle', 'gesehen', undefined, 'I saw you yesterday.'),
    f('habensein', 'Wir ___ gestern ins Stadion gegangen.', 'haben or sein, wir', 'sind', 'Movement from A to B: sein.', 'We went to the stadium yesterday.'),
    f('habensein', 'Ich ___ gestern lange geschlafen.', 'haben or sein, ich', 'habe', 'schlafen takes haben.', 'I slept for a long time yesterday.'),
    f('prefixes', 'Sie ist früh ___.', 'aufstehen, participle', 'aufgestanden', 'Separable: auf-ge-standen. Changing state or position takes sein.', 'She got up early.'),
  ],
);

const plurals = defineFill(
  { id: 'plurals', name: 'Noun plurals', emoji: '👯', level: 'A1', description: 'Type the plural of the noun in brackets.' },
  (f) => [
    f('basics', 'Das Wochenende hat zwei ___.', 'plural of Tag', 'Tage', undefined, 'The weekend has two days.'),
    f('mascneut', 'Wir haben drei ___.', 'plural of Kind', 'Kinder', undefined, 'We have three children.'),
    f('mascneut', 'Ich esse zwei ___.', 'plural of Brötchen', 'Brötchen', 'Nouns ending in -chen stay the same.', 'I eat two bread rolls.'),
    f('feminine', 'Sie hat zwei ___.', 'plural of Schwester', 'Schwestern', undefined, 'She has two sisters.'),
    f('s', 'Er hat drei ___.', 'plural of Auto', 'Autos', 'Nouns ending in a vowel often take -s.', 'He has three cars.'),
    f('feminine', 'Wir kaufen zwei ___.', 'plural of Wurst', 'Würste', 'A few feminine nouns take ¨-e: Wurst → Würste.', 'We buy two sausages.'),
    f('mascneut', 'Meine ___ kommen morgen.', 'plural of Bruder', 'Brüder', undefined, 'My brothers are coming tomorrow.'),
    f('feminine', 'Ich habe zwei ___.', 'plural of Tasse', 'Tassen', undefined, 'I have two cups.'),
    f('s', 'Im Stadion sind viele ___.', 'plural of Fan', 'Fans', undefined, 'There are many fans in the stadium.'),
    f('dative', 'Ich spiele mit den ___.', 'dative plural of Kind', 'Kindern', 'Dative plural: add -n (Kinder → Kindern).', 'I play with the children.'),
    f('dative', 'Wir gehen mit den ___ ins Stadion.', 'dative plural of Freund', 'Freunden', undefined, 'We go to the stadium with the friends.'),
    f('feminine', 'Die ___ sind groß.', 'plural of Stadt', 'Städte', 'Stadt is one of the feminine nouns with ¨-e.', 'The cities are big.'),
    f('dative', 'Ich helfe den ___.', 'dative plural of Nachbarin', 'Nachbarinnen', 'Nachbarinnen already ends in -n, so nothing more is added.', 'I help the (female) neighbours.'),
  ],
);

const praeteritum = defineFill(
  { id: 'praeteritum', name: 'Präteritum: war, hatte, konnte', emoji: '📜', level: 'A2', description: 'Type the simple past of sein, haben and the modals.' },
  (f) => [
    f('seinhaben', 'Gestern ___ ich im Büro.', 'sein, ich, past', 'war', undefined, 'I was in the office yesterday.'),
    f('seinhaben', 'Wir ___ keine Zeit.', 'haben, wir, past', 'hatten', undefined, 'We had no time.'),
    f('modals', 'Ich ___ nicht kommen.', 'können, ich, past', 'konnte', 'No umlaut in the past: konnte.', 'I couldn’t come.'),
    f('modals', 'Er ___ früh aufstehen.', 'müssen, er, past', 'musste', undefined, 'He had to get up early.'),
    f('seinhaben', 'Du ___ gestern krank.', 'sein, du, past', 'warst', undefined, 'You were ill yesterday.'),
    f('modals', 'Wir ___ nicht ins Stadion gehen.', 'dürfen, wir, past', 'durften', undefined, 'We weren’t allowed to go to the stadium.'),
    f('others', 'Es ___ Kuchen.', 'es gibt, past', 'gab', undefined, 'There was cake.'),
    f('others', 'Ich ___ das nicht.', 'wissen, ich, past', 'wusste', undefined, 'I didn’t know that.'),
    f('seinhaben', 'Ihr ___ im Urlaub.', 'sein, ihr, past', 'wart', undefined, 'You (all) were on holiday.'),
    f('seinhaben', 'Sie ___ Hunger.', 'haben, sie (she), past', 'hatte', undefined, 'She was hungry.'),
    f('modals', 'Ich ___ unbedingt gewinnen.', 'wollen, ich, past', 'wollte', undefined, 'I really wanted to win.'),
    f('modals', 'Du ___ mir helfen.', 'sollen, du, past', 'solltest', 'du ending in the past: -st.', 'You were supposed to help me.'),
  ],
);

const comparatives = defineFill(
  { id: 'comparatives', name: 'Comparatives & superlatives', emoji: '🥇', level: 'A2', description: 'Type schneller, am schnellsten, besser als…' },
  (f) => [
    f('forms', 'Köln ist ___ als Bonn.', 'groß, comparative', 'größer', 'Many short adjectives take an umlaut.', 'Cologne is bigger than Bonn.'),
    f('forms', 'Mein Bruder ist ___ als ich.', 'alt, comparative', 'älter', undefined, 'My brother is older than I am.'),
    f('irregular', 'Dieser Wein ist ___ als der andere.', 'gut, comparative', 'besser', undefined, 'This wine is better than the other one.'),
    f('irregular', 'Ich trinke ___ Kölsch als Wein.', 'gern, comparative', 'lieber', 'gern → lieber → am liebsten.', 'I prefer Kölsch to wine.'),
    f('noun', 'Er ist der ___ Spieler.', 'gut, superlative before a noun', 'beste', undefined, 'He is the best player.'),
    f('comparing', 'Sie ist so groß ___ ihr Bruder.', 'als or wie?', 'wie', 'so … wie = as … as.', 'She is as tall as her brother.'),
    f('noun', 'Das ist die ___ Stadt.', 'schön, superlative before a noun', 'schönste', undefined, 'That is the most beautiful city.'),
    f('irregular', 'Er spielt am ___.', 'gut, am + superlative', 'besten', undefined, 'He plays best.'),
    f('forms', 'Im Sommer ist es ___ als im Winter.', 'warm, comparative', 'wärmer', undefined, 'It is warmer in summer than in winter.'),
    f('irregular', 'Am ___ trinke ich Kölsch.', 'gern, superlative', 'liebsten', undefined, 'I like drinking Kölsch most of all.'),
    f('irregular', 'Der Dom ist ___ als das Rathaus.', 'hoch, comparative', 'höher', 'hoch loses its c: höher.', 'The cathedral is taller than the town hall.'),
    f('forms', 'Sie ist am ___ in der Familie.', 'alt, am + superlative', 'ältesten', 'Adjectives ending in -t, -d, -s, -ß, -z add -esten.', 'She is the oldest in the family.'),
    f('irregular', 'Ich habe ___ Hunger als du.', 'viel, comparative', 'mehr', undefined, 'I am hungrier than you.'),
  ],
);

const adjectives = defineFill(
  { id: 'adjectives', name: 'Adjective endings', emoji: '🍺', level: 'A2', description: 'Add the right ending to the adjective before a noun.' },
  (f) => [
    f('ein', 'Ich möchte ein ___ Kölsch.', 'kalt + ending, after ein', 'kaltes', 'Neuter after ein: the adjective shows the gender with -es.', 'I would like a cold Kölsch.'),
    f('der', 'Der ___ Kuchen schmeckt super.', 'lecker + ending, after der', 'leckere', 'After der, the nominative is -e.', 'The delicious cake tastes great.'),
    f('ein', 'Er ist ein ___ Spieler.', 'gut + ending, after ein', 'guter', 'Masculine nominative after ein: -er.', 'He is a good player.'),
    f('ein', 'Sie hat eine ___ Katze.', 'klein + ending, after eine', 'kleine', undefined, 'She has a small cat.'),
    f('der', 'Ich sehe den ___ Torwart.', 'neu + ending, after den', 'neuen', 'Masculine accusative after den: -en.', 'I see the new goalkeeper.'),
    f('ein', 'Wir haben einen ___ Hund.', 'groß + ending, after einen', 'großen', undefined, 'We have a big dog.'),
    f('when', 'Das Kölsch ist ___.', 'kalt, after sein', 'kalt', 'After sein there is no ending.', 'The Kölsch is cold.'),
    f('ein', 'Er ist mein ___ Bruder.', 'älter + ending, after mein', 'älterer', undefined, 'He is my older brother.'),
    f('der', 'Mit dem ___ Auto fahren wir nach Köln.', 'neu + ending, after dem', 'neuen', 'Dative after der/die/das words: -en.', 'We are going to Cologne in the new car.'),
    f('none', 'Ich trinke gern ___ Kaffee.', 'schwarz + ending, no article', 'schwarzen', 'No article, masculine accusative: -en.', 'I like drinking black coffee.'),
    f('der', 'Die ___ Weine sind teuer.', 'gut + ending, after die (plural)', 'guten', undefined, 'The good wines are expensive.'),
    f('ein', 'Das ist ein ___ Haus.', 'schön + ending, after ein', 'schönes', undefined, 'That is a beautiful house.'),
    f('der', 'Ich kaufe das ___ Trikot.', 'rot + ending, after das', 'rote', 'Neuter accusative after das: -e.', 'I buy the red shirt.'),
  ],
);

const reflexive = defineFill(
  { id: 'reflexive', name: 'Reflexive verbs', emoji: '🪞', level: 'A2', description: 'Type the reflexive pronoun: mich, dich, sich, uns, euch, mir…' },
  (f) => [
    f('common', 'Ich freue ___ auf das Spiel.', 'ich', 'mich', undefined, 'I am looking forward to the match.'),
    f('common', 'Wir treffen ___ am Dom.', 'wir', 'uns', undefined, 'We are meeting at the cathedral.'),
    f('common', 'Er freut ___ über das Geschenk.', 'er', 'sich', undefined, 'He is pleased about the present.'),
    f('common', 'Freust du ___ auf die Reise?', 'du', 'dich', undefined, 'Are you looking forward to the trip?'),
    f('dative', 'Ich wasche ___ die Hände.', 'ich, dative', 'mir', 'With another object (die Hände), the pronoun is dative.', 'I wash my hands.'),
    f('pronouns', 'Ihr müsst ___ beeilen.', 'ihr', 'euch', undefined, 'You (all) have to hurry.'),
    f('pronouns', 'Sie unterhalten ___ lange.', 'sie, they', 'sich', undefined, 'They chat for a long time.'),
    f('dative', 'Ich ziehe ___ eine Jacke an.', 'ich, dative', 'mir', undefined, 'I put on a jacket.'),
    f('dative', 'Ich ziehe ___ an.', 'ich, accusative', 'mich', 'No other object, so accusative: I get dressed.', 'I get dressed.'),
    f('pronouns', 'Setzen Sie ___, bitte!', 'Sie, formal', 'sich', 'Formal Sie uses sich.', 'Please sit down!'),
    f('position', 'Darf ich ___ vorstellen?', 'ich', 'mich', undefined, 'May I introduce myself?'),
    f('dative', 'Du putzt ___ die Zähne.', 'du, dative', 'dir', undefined, 'You brush your teeth.'),
  ],
);

const twoway = defineFill(
  { id: 'twoway', name: 'Two-way prepositions', emoji: '↔️', level: 'A2', description: 'Wohin? takes the accusative. Wo? takes the dative.' },
  (f) => [
    f('wowohin', 'Ich gehe in ___ Park.', 'der Park, wohin?', 'den', 'Movement to a place: accusative.', 'I go into the park.'),
    f('wowohin', 'Wir sind in ___ Park.', 'der Park, wo?, not contracted', 'dem', 'Location: dative.', 'We are in the park.'),
    f('wowohin', 'Das Bild hängt an ___ Wand.', 'die Wand, wo?', 'der', undefined, 'The picture is hanging on the wall.'),
    f('wowohin', 'Ich hänge das Bild an ___ Wand.', 'die Wand, wohin?', 'die', undefined, 'I hang the picture on the wall.'),
    f('pairs', 'Das Buch liegt auf ___ Tisch.', 'der Tisch, wo?', 'dem', 'liegen = location: dative.', 'The book is lying on the table.'),
    f('pairs', 'Ich lege das Buch auf ___ Tisch.', 'der Tisch, wohin?', 'den', 'legen = movement: accusative.', 'I put the book on the table.'),
    f('wowohin', 'Wir fahren in ___ Stadt.', 'die Stadt, wohin?', 'die', undefined, 'We drive into town.'),
    f('wowohin', 'Er sitzt neben ___ Frau.', 'die Frau, wo?', 'der', 'sitzen = location: dative.', 'He is sitting next to his wife.'),
    f('contractions', 'Wir gehen ___ Kino.', 'in + das, one word', ['ins', 'in das'], 'in + das = ins.', 'We are going to the cinema.'),
    f('contractions', 'Wir sind ___ Büro.', 'in + dem, one word', ['im', 'in dem'], 'in + dem = im.', 'We are in the office.'),
    f('pairs', 'Der Hund liegt unter ___ Tisch.', 'der Tisch, wo?', 'dem', undefined, 'The dog is lying under the table.'),
    f('places', 'Wir treffen uns vor ___ Dom.', 'der Dom, wo?', 'dem', 'The meeting happens at one place, with no movement: dative.', 'We are meeting in front of the cathedral.'),
  ],
);

const pronouns = defineFill(
  { id: 'pronouns', name: 'Pronouns & possessives', emoji: '👤', level: 'A1', description: 'Type ihn, mir, uns, unsere… in the right case.' },
  (f) => [
    f('personal', 'Das ist Anna. ___ ist meine Schwester.', 'she', 'Sie', undefined, 'That is Anna. She is my sister.'),
    f('cases', 'Wo ist Peter? Ich sehe ___ nicht.', 'er, accusative', 'ihn', undefined, 'Where is Peter? I can’t see him.'),
    f('cases', 'Ich helfe ___.', 'she, dative', 'ihr', 'helfen takes the dative.', 'I help her.'),
    f('cases', 'Kannst du ___ helfen?', 'ich, dative', 'mir', undefined, 'Can you help me?'),
    f('cases', 'Ich liebe ___.', 'du, accusative', 'dich', undefined, 'I love you.'),
    f('forms', 'Das ist mein Bruder. ___ Frau heißt Sarah.', 'his, before Frau', 'Seine', undefined, 'This is my brother. His wife is called Sarah.'),
    f('forms', 'Das ist Anna und ___ Mann.', 'her, before Mann', 'ihr', undefined, 'This is Anna and her husband.'),
    f('endings', 'Wir besuchen ___ Eltern.', 'our, before Eltern', 'unsere', 'Plural possessives take -e: unsere Eltern.', 'We visit our parents.'),
    f('cases', 'Er gibt ___ das Buch.', 'wir, dative', 'uns', undefined, 'He gives us the book.'),
    f('cases', 'Das Buch gehört ___.', 'er, dative', 'ihm', 'gehören takes the dative.', 'The book belongs to him.'),
    f('endings', 'Ich habe ___ Hund mitgebracht.', 'my, before Hund (accusative)', 'meinen', 'Masculine accusative: mein → meinen.', 'I brought my dog.'),
    f('cases', 'Wie geht es ___?', 'Sie, formal, dative', 'Ihnen', undefined, 'How are you?'),
    f('cases', 'Ich rufe ___ morgen an.', 'ihr (you all), accusative', 'euch', undefined, 'I will call you (all) tomorrow.'),
  ],
);

/** In the same learning order as the grammar sets. */
export const FILL_GRAMMAR: FillSet[] = [plurals, present, pronouns, cases, modals, perfekt, twoway, praeteritum, reflexive, adjectives, comparatives];
