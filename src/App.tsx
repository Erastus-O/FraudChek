import { useEffect, useState } from 'react';
import CaseReview from './screens/CaseReview';
import Review from './screens/Review';
import FraudPatterns from './screens/FraudPatterns';
import Chekr from './screens/Chekr';
import Reports from './screens/Reports';
import States from './States';
import { reset } from './lib/store';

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
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem('fc.theme') === 'Dark' ? 'Dark' : 'Light';
    } catch {
      return 'Light'; // storage blocked, e.g. in a sandboxed frame
    }
  });

  useEffect(() => {
    const onHash = () => {
      setRoute(readHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('fc.theme', theme);
    } catch {
      /* storage blocked */
    }
    document.documentElement.setAttribute('data-theme', theme === 'Dark' ? 'dark' : 'light');
  }, [theme]);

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
      <div className="shell-tools" role="group" aria-label="Prototype tools">
        <a href="#/states">Screen states</a>
        <button
          type="button"
          onClick={() => {
            reset();
            window.location.hash = '#/cases';
            window.location.reload();
          }}
        >
          Reset demo data
        </button>
        <button type="button" onClick={() => setTheme(theme === 'Dark' ? 'Light' : 'Dark')} aria-pressed={theme === 'Dark'}>
          {theme === 'Dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </div>
    </>
  );
}
