import { useEffect, useState } from 'react';

export type Route =
  | { page: 'home' }
  | { page: 'invalid' }
  | { page: 'flashcards'; topic?: string }
  | { page: 'quiz'; quizId?: string }
  | { page: 'blitz' }
  | { page: 'fill'; setId?: string }
  | { page: 'roleplay'; sceneId?: string }
  | { page: 'grammar'; setId?: string; practice?: boolean }
  | { page: 'words'; topic?: string }
  | { page: 'progress' }
  | { page: 'settings' };

/** Hash-based routing: works on GitHub Pages without server-side rewrites. */
export function parseHash(hash: string): Route {
  let parts: string[];
  try {
    parts = hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  } catch (error) {
    if (error instanceof URIError) return { page: 'invalid' };
    throw error;
  }
  const [page, arg, sub] = parts;
  switch (page) {
    case 'flashcards':
      return { page, topic: arg || undefined };
    case 'quiz':
      return { page, quizId: arg || undefined };
    case 'grammar':
      return arg ? { page, setId: arg, practice: sub === 'practice' } : { page };
    case 'fill':
      return { page, setId: arg || undefined };
    case 'roleplay':
      return { page, sceneId: arg || undefined };
    case 'words':
      return { page, topic: arg || undefined };
    case 'blitz':
    case 'progress':
    case 'settings':
      return { page };
    default:
      return { page: 'home' };
  }
}

export const href = (...parts: string[]) => `#/${parts.map(encodeURIComponent).join('/')}`;

export function navigate(...parts: string[]) {
  window.location.hash = href(...parts);
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
