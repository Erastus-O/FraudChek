import { createRoot } from 'react-dom/client';
import './styles/fonts.css';
import '@nokgridcore/ui/styles.css';
import './styles/app.css';
import './styles/shell.css';
import App from './App';
import { startChartText } from './lib/chartText';

createRoot(document.getElementById('root')!).render(
  <>
    <App />
  </>,
);

startChartText();
