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

  it('parses the grammar index, guide and practice routes', () => {
    expect(parseHash(href('grammar'))).toEqual({ page: 'grammar' });
    expect(parseHash(href('grammar', 'cases'))).toEqual({ page: 'grammar', setId: 'cases', practice: false });
    expect(parseHash(href('grammar', 'mixed', 'practice'))).toEqual({ page: 'grammar', setId: 'mixed', practice: true });
  });

  it('parses the fill-in and role-play routes', () => {
    expect(parseHash(href('fill'))).toEqual({ page: 'fill', setId: undefined });
    expect(parseHash(href('fill', 'cases'))).toEqual({ page: 'fill', setId: 'cases' });
    expect(parseHash(href('roleplay', 'brauhaus'))).toEqual({ page: 'roleplay', sceneId: 'brauhaus' });
  });
});
