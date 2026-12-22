import { Layout } from './components/Layout';
import { Empty } from './components/ui';
import { Blitz } from './modes/blitz/Blitz';
import { Fill } from './modes/fill/Fill';
import { Flashcards } from './modes/flashcards/Flashcards';
import { Practice } from './modes/practice/Practice';
import { Quiz } from './modes/quiz/Quiz';
import { Roleplay } from './modes/roleplay/Roleplay';
import { Grammar } from './pages/Grammar';
import { Home } from './pages/Home';
import { ProgressPage } from './pages/ProgressPage';
import { Settings } from './pages/Settings';
import { Words } from './pages/Words';
import { href, useRoute } from './router';

export default function App() {
  const route = useRoute();
  let page;
  switch (route.page) {
    case 'invalid':
      page = (
        <Empty icon="!" title="Invalid link">
          <p>This link contains invalid URL encoding. Your saved progress has not changed.</p>
          <a className="btn btn-primary" href={href()}>Go home</a>
        </Empty>
      );
      break;
    case 'flashcards':
      page = <Flashcards topic={route.topic} />;
      break;
    case 'quiz':
      page = <Quiz quizId={route.quizId} />;
      break;
    case 'blitz':
      page = <Blitz />;
      break;
    case 'fill':
      page = <Fill setId={route.setId} />;
      break;
    case 'roleplay':
      page = <Roleplay sceneId={route.sceneId} />;
      break;
    case 'grammar':
      page = route.setId && route.practice ? <Practice setId={route.setId} /> : <Grammar setId={route.setId} />;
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
