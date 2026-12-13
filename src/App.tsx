import { Layout } from './components/Layout';
import { Blitz } from './modes/blitz/Blitz';
import { Flashcards } from './modes/flashcards/Flashcards';
import { Quiz } from './modes/quiz/Quiz';
import { Home } from './pages/Home';
import { ProgressPage } from './pages/ProgressPage';
import { Settings } from './pages/Settings';
import { Words } from './pages/Words';
import { useRoute } from './router';

export default function App() {
  const route = useRoute();
  let page;
  switch (route.page) {
    case 'flashcards':
      page = <Flashcards topic={route.topic} />;
      break;
    case 'quiz':
      page = <Quiz quizId={route.quizId} />;
      break;
    case 'blitz':
      page = <Blitz />;
      break;
    case 'words':
      page = <Words topic={route.topic} />;
      break;
    case 'progress':
      page = <ProgressPage />;
      break;
    case 'settings':
      page = <Settings />;
      break;
    default:
      page = <Home />;
  }
  return <Layout route={route}>{page}</Layout>;
}
