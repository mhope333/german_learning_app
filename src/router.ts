import { useEffect, useState } from 'react';

export type Route =
  | { page: 'home' }
  | { page: 'flashcards'; topic?: string }
  | { page: 'quiz'; quizId?: string }
  | { page: 'blitz' }
  | { page: 'words'; topic?: string }
  | { page: 'progress' }
  | { page: 'settings' };

/** Hash-based routing: works on GitHub Pages without server-side rewrites. */
export function parseHash(hash: string): Route {
  const [page, arg] = hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  switch (page) {
    case 'flashcards':
      return { page, topic: arg || undefined };
    case 'quiz':
      return { page, quizId: arg || undefined };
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
