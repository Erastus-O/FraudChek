import { useEffect, useState } from 'react';
import CaseReview from './screens/CaseReview';
import Review from './screens/Review';
import FraudPatterns from './screens/FraudPatterns';
import Chekr from './screens/Chekr';
import Reports from './screens/Reports';
import States from './States';

type Theme = 'Light' | 'Dark';

/** Reads "#/review?scenario=Resolved" into { path: "/review", params: { scenario: "Resolved" } }. */
function readHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/cases';
  const [path, query = ''] = raw.split('?');
  const params = Object.fromEntries(new URLSearchParams(query));
  return { path: path || '/cases', params };
}

export default function App() {
  const [route, setRoute] = useState(readHash);
  // The theme switch was removed from the navigation, so the app always uses light mode.
  const theme: Theme = 'Light';

  useEffect(() => {
    const onHash = () => {
      setRoute(readHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  const { path, params } = route;
  const key = window.location.hash; // a new URL starts the screen fresh
  const props = { theme, ...params };

  let screen;
  switch (path) {
    case '/review': screen = <Review key={key} {...props} />; break;
    case '/patterns': screen = <FraudPatterns key={key} {...props} />; break;
    case '/chekr': screen = <Chekr key={key} {...props} />; break;
    case '/reports': screen = <Reports key={key} {...props} />; break;
    case '/states': screen = <States theme={theme} />; break;
    default: screen = <CaseReview key={key} {...props} />;
  }

  return (
    <>
      {screen}
    </>
  );
}
