import { describe, expect, it } from 'vitest';
import { href, parseHash } from './router';

describe('parseHash', () => {
  it.each(['#/%', '#/quiz/%E0%A4%A', '#/words/%FF'])('reports malformed encoding in %s without throwing', (hash) => {
    expect(parseHash(hash)).toEqual({ page: 'invalid' });
  });

  it('preserves valid encoded routes and generated links', () => {
    expect(parseHash('#/%71uiz/topic%2Dsports')).toEqual({ page: 'quiz', quizId: 'topic-sports' });
    expect(parseHash(href('words', 'family'))).toEqual({ page: 'words', topic: 'family' });
    expect(parseHash(href('settings'))).toEqual({ page: 'settings' });
  });
});
