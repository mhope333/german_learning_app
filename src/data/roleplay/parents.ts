import type { Scene } from '../../types';
import { line, reply, turn } from './define';

export const parents: Scene = {
  id: 'parents',
  title: 'Meeting the parents',
  emoji: '🏡',
  level: 'A1',
  description: 'First visit: Sie vs du, a drink, dinner, small talk and saying goodbye.',
  setup: 'You are at your partner’s family home for the first time. Their mother opens the door. You have never met before, so start formally and let the parents offer “du”.',
  partner: 'Frau Becker and Herr Becker (your partner’s parents)',
  turns: [
    turn(
      line('Guten Abend! Sie müssen {name} sein. Herzlich willkommen!', 'Good evening! You must be {name}. Welcome!'),
      reply('great', 'Guten Abend, Frau Becker! Freut mich, Sie kennenzulernen.', 'Good evening, Mrs Becker! Pleased to meet you.', 'Greeting, name and the formal “Sie”: the safest way to meet someone’s parents.', line('Die Freude ist ganz meinerseits. Kommen Sie doch herein!', 'The pleasure is all mine. Please come in!')),
      reply('ok', 'Hallo! Ich bin {name}.', 'Hello! I’m {name}.', 'Perfectly understandable, but a bit casual for a first meeting. Add the name and “Freut mich, Sie kennenzulernen”.', line('Hallo {name}! Kommen Sie herein.', 'Hello {name}! Come in.')),
      reply('awkward', 'Hey, na? Wie geht’s dir?', 'Hey, how’s it going?', 'Too casual, and “dir” is the informal du. With someone’s parents, start with Sie: “Wie geht es Ihnen?”', line('Äh … gut, danke. Kommen Sie herein.', 'Er … fine, thanks. Come in.')),
    ),
    turn(
      line('Darf ich Ihnen etwas zu trinken anbieten? Wasser, Saft, ein Glas Wein?', 'May I offer you something to drink? Water, juice, a glass of wine?'),
      reply('great', 'Ja, gerne. Ein Glas Wasser, bitte.', 'Yes, gladly. A glass of water, please.', '“Ja, gerne” is warm and polite, and “bitte” finishes it off.', line('Selbstverständlich. Setzen Sie sich doch!', 'Of course. Please have a seat!')),
      reply('ok', 'Ja, Wasser.', 'Yes, water.', 'Clear, but curt. Add “bitte”: “Ja, Wasser, bitte.”', line('Gern. Setzen Sie sich.', 'Sure. Have a seat.')),
      reply('awkward', 'Ich will ein Bier.', 'I want a beer.', '“Ich will” sounds like a demand. Use “Ich möchte …” or “Ich hätte gern …”, and don’t forget “bitte”.', line('Oh … ja, natürlich. Ein Bier.', 'Oh … yes, of course. A beer.')),
    ),
    turn(
      line('Wir sind hier nicht so förmlich. Ich bin Thomas, und das ist Karin. Wir können gern du sagen.', 'We’re not so formal here. I’m Thomas, and this is Karin. We can use “du” if you like.', 'Herr Becker'),
      reply('great', 'Sehr gern, danke! Ich bin {name}.', 'Gladly, thank you! I’m {name}.', 'Accept the offer with thanks. The older person offers “du”, and from now on you use it too.', line('Schön, {name}! Dann kommt, setzt euch an den Tisch.', 'Lovely, {name}! Come and sit at the table, then.', 'Herr Becker')),
      reply('ok', 'Okay. Dann sage ich jetzt du.', 'Okay. Then I’ll say du now.', 'Correct, but it sounds stiff, like announcing a rule. A simple “Sehr gern, danke!” is warmer.', line('Genau. Komm, setz dich.', 'Exactly. Come, sit down.', 'Herr Becker')),
      reply('awkward', 'Nein, ich bleibe lieber beim Sie.', 'No, I’d rather stay with Sie.', 'Turning down a friendly offer of “du” can feel cold. Accept it and say thanks.', line('Ach so … wie du möchtest.', 'Oh … as you like.', 'Herr Becker')),
    ),
    turn(
      line('So, das Essen ist fertig! Ich hoffe, du hast Hunger. Es gibt Schnitzel mit Kartoffelsalat.', 'Right, dinner is ready! I hope you’re hungry. There’s schnitzel with potato salad.'),
      reply('great', 'Das riecht wunderbar! Vielen Dank für die Einladung.', 'That smells wonderful! Thank you very much for the invitation.', 'A compliment plus thanks for the invitation is exactly what a host hopes to hear.', line('Das freut mich! Guten Appetit!', 'I’m glad! Enjoy your meal!')),
      reply('ok', 'Ja, ich habe Hunger.', 'Yes, I’m hungry.', 'It answers the question, but misses the chance to thank your host.', line('Gut! Dann guten Appetit.', 'Good! Then enjoy your meal.')),
      reply('awkward', 'Das sieht komisch aus.', 'That looks weird.', 'Even if it were true, this sounds rude. Stay positive: “Das sieht lecker aus!”', line('Na ja … probier erst mal.', 'Well … try it first.')),
    ),
    turn(
      line('Und, schmeckt es dir?', 'So, do you like it?', 'Herr Becker'),
      reply('great', 'Es schmeckt super! Hast du das selbst gemacht, Karin?', 'It tastes great! Did you make it yourself, Karin?', 'Praise, plus a question that lets the cook talk. You use “du” because it was offered.', line('Ja, das ist ein altes Familienrezept.', 'Yes, it’s an old family recipe.', 'Frau Becker')),
      reply('ok', 'Ja, es ist gut.', 'Yes, it’s good.', 'Polite enough but flat. “Es schmeckt super!” shows more enthusiasm.', line('Das freut mich.', 'I’m glad.', 'Frau Becker')),
      reply('awkward', 'Es geht so.', 'It’s so-so.', '“Es geht so” means “not great”. At someone’s table, that is the last thing you want to say.', line('Oh … schade.', 'Oh … what a shame.', 'Frau Becker')),
    ),
    turn(
      line('Und was machst du beruflich?', 'And what do you do for a living?', 'Herr Becker'),
      reply('great', 'Ich arbeite in der IT. Und was hast du früher gemacht?', 'I work in IT. And what did you do before?', 'You answer and ask back, which keeps a conversation going.', line('Ich war Lehrer, aber jetzt bin ich in Rente.', 'I was a teacher, but now I’m retired.', 'Herr Becker')),
      reply('ok', 'Ich arbeite in der IT.', 'I work in IT.', 'Correct, but it ends the conversation. Add a question or a detail.', line('Interessant!', 'Interesting!', 'Herr Becker')),
      reply('awkward', 'Das geht dich nichts an.', 'That’s none of your business.', 'Very rude, even as a joke. Small talk about work is normal in Germany.', line('Oh … entschuldige, das war nur eine Frage.', 'Oh … sorry, it was just a question.', 'Herr Becker')),
    ),
    turn(
      line('Es ist schon spät. Schön, dass du da warst!', 'It’s getting late. Lovely that you were here!'),
      reply('great', 'Vielen Dank für den schönen Abend und das leckere Essen! Bis bald!', 'Thank you for the lovely evening and the delicious food! See you soon!', 'Thank them for both the evening and the food, then suggest a next visit.', line('Gern geschehen! Komm bald wieder. Gute Heimfahrt!', 'You’re welcome! Come again soon. Safe journey home!')),
      reply('ok', 'Tschüss!', 'Bye!', 'Friendly, but quite short after a whole dinner. Say thank you too.', line('Tschüss! Gute Heimfahrt.', 'Bye! Safe journey home.')),
      reply('awkward', 'Gut, ich gehe jetzt.', 'Good, I’m leaving now.', 'This sounds as if you were glad to go. Say thanks and add something warm.', line('Äh … ja. Tschüss.', 'Er … yes. Bye.')),
    ),
  ],
};
