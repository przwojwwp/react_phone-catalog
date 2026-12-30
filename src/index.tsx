import { createRoot } from 'react-dom/client';
import { HashRouter as Router } from 'react-router-dom';

import { App } from './App';
import { MobileMenuProvider } from './modules/Layout/context';

import './styles/main.scss';

createRoot(document.getElementById('root') as HTMLElement).render(
  <MobileMenuProvider>
    <Router>
      <App />
    </Router>
  </MobileMenuProvider>,
);
