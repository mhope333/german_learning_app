import type { Scene } from '../../types';
import { line, reply, turn } from './define';

export const brauhaus: Scene = {
  id: 'brauhaus',
  title: 'At the Brauhaus',
  emoji: '🍺',
  level: 'A1',
  description: 'Get a table, order Kölsch and dinner, and pay the bill.',
  setup: 'You walk into a busy Cologne Brauhaus with a friend. The waiter is moving quickly between the tables. With staff you don’t know, use Sie.',
  partner: 'The waiter',
  turns: [
    turn(
      line('Guten Abend! Suchen Sie einen Platz?', 'Good evening! Are you looking for a table?'),
      reply('great', 'Guten Abend! Haben Sie noch einen Tisch für zwei frei?', 'Good evening! Do you have a table for two free?', 'Polite, complete and in the Sie form.', line('Natürlich. Dort hinten ist noch ein Tisch frei. Folgen Sie mir bitte.', 'Of course. There’s a free table at the back. Please follow me.')),
      reply('ok', 'Ja. Zwei.', 'Yes. Two.', 'You’ll be understood, but a full question sounds friendlier.', line('Gut, folgen Sie mir.', 'Fine, follow me.')),
      reply('awkward', 'Gib mir einen Tisch!', 'Give me a table!', 'An order in the du form. Ask politely: “Haben Sie einen Tisch für zwei?”', line('Äh … ja, folgen Sie mir.', 'Er … yes, follow me.')),
    ),
    turn(
      line('Was darf ich Ihnen zu trinken bringen?', 'What can I bring you to drink?'),
      reply('great', 'Zwei Kölsch, bitte.', 'Two Kölsch, please.', 'Short and natural. In a Brauhaus nobody expects a long sentence.', line('Kommt sofort!', 'Coming right up!')),
      reply('ok', 'Zwei Kölsch.', 'Two Kölsch.', 'Clear, but it needs a “bitte”.', line('Kommt sofort.', 'Coming right up.')),
      reply('awkward', 'Ich will Kölsch haben.', 'I want to have Kölsch.', '“Ich will” sounds demanding, and “haben” is unnecessary. Say “Zwei Kölsch, bitte.”', line('Wie viele denn?', 'How many?')),
    ),
    turn(
      line('So, zwei Kölsch, bitte schön. Möchten Sie schon etwas essen?', 'There you go, two Kölsch. Would you like something to eat already?'),
      reply('great', 'Danke! Ja, gerne. Was können Sie empfehlen?', 'Thanks! Yes, gladly. What can you recommend?', 'Asking for a recommendation is natural and polite.', line('Das Schnitzel ist sehr beliebt, und die Blutwurst auch.', 'The schnitzel is very popular, and so is the black pudding.')),
      reply('ok', 'Ja, die Speisekarte.', 'Yes, the menu.', 'Understandable, but curt. Try “Könnten wir bitte die Speisekarte haben?”', line('Bitte sehr.', 'Here you are.')),
      reply('awkward', 'Ich haben Hunger. Essen bitte!', 'I have hunger. Food please!', 'Careful with the verb: ich habe, not “ich haben”. Say “Ich habe Hunger.”', line('Gleich, gleich.', 'In a moment.')),
    ),
    turn(
      line('Was darf es zu essen sein?', 'What would you like to eat?'),
      reply('great', 'Ich hätte gern das Schnitzel mit Kartoffelpüree, bitte.', 'I’d like the schnitzel with mashed potatoes, please.', '“Ich hätte gern …” is the polite, everyday way to order.', line('Sehr gut. Kommt gleich.', 'Very good. It’s coming.')),
      reply('ok', 'Schnitzel mit Kartoffelpüree.', 'Schnitzel with mashed potatoes.', 'It works, but there’s no verb and no “bitte”. It sounds abrupt.', line('Gut.', 'Fine.')),
      reply('awkward', 'Ich will jetzt sofort das Schnitzel!', 'I want the schnitzel right now!', 'Demanding and impatient. Use “Ich hätte gern …”.', line('Langsam, langsam. Das dauert ein bisschen.', 'Easy now. It takes a little while.')),
    ),
    turn(
      line('Na, schmeckt es? Noch ein Kölsch?', 'So, is it good? Another Kölsch?'),
      reply('great', 'Es schmeckt super, danke! Ja, bitte noch zwei Kölsch.', 'It tastes great, thanks! Yes, two more Kölsch please.', 'You answer both questions, and you’re polite.', line('Kommt sofort!', 'Coming right up!')),
      reply('ok', 'Ja.', 'Yes.', 'Fine for a busy Brauhaus, but a bit curt. “Ja, gerne!” is better.', line('Alles klar.', 'All right.')),
      reply('awkward', 'Das Glas ist viel zu klein!', 'The glass is far too small!', 'Kölsch always comes in a small 0.2 l glass, the Stange. It’s the tradition, so complaining sounds odd.', line('Das ist bei uns so üblich. Es gibt ja gleich Nachschub!', 'That’s how it is here. Refills come quickly!')),
    ),
    turn(
      line('Darf es sonst noch etwas sein?', 'Can I get you anything else?'),
      reply('great', 'Nein, danke. Die Rechnung, bitte.', 'No, thank you. The bill, please.', 'A polite no, plus the standard phrase for asking for the bill.', line('Sehr gern. Ich bringe sie Ihnen gleich.', 'Gladly. I’ll bring it right away.')),
      reply('ok', 'Zahlen!', 'Pay!', 'Waiters understand “Zahlen!”, but it’s curt. “Zahlen, bitte” is the usual way.', line('Kommt gleich.', 'Coming up.')),
      reply('awkward', 'Wo ist meine Rechnung?', 'Where is my bill?', 'This sounds like a complaint. Ask: “Die Rechnung, bitte.”', line('Moment, ich komme gleich.', 'One moment, I’m coming.')),
    ),
    turn(
      line('Das macht 38 Euro 50.', 'That comes to 38 euros 50.'),
      reply('great', 'Hier, bitte. Stimmt so!', 'Here you go. Keep the change!', '“Stimmt so” means “keep the change”, the normal way of tipping. Say it when you hand over the money.', line('Vielen Dank! Einen schönen Abend noch!', 'Thank you very much! Have a nice evening!')),
      reply('ok', 'Hier. Danke.', 'Here. Thanks.', 'Perfectly fine, but a little short. With “bitte” and “Stimmt so” it feels friendlier.', line('Danke. Schönen Abend noch.', 'Thanks. Have a nice evening.')),
      reply('awkward', 'Das ist viel zu teuer!', 'That’s far too expensive!', 'You ordered and ate, so complaining about the price now is rude.', line('Das ist leider der Preis.', 'Unfortunately, that’s the price.')),
    ),
  ],
};
