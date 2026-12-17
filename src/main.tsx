import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles load first so component styles can override them.
import './styles/global.css';
import './styles/dark.css';
import App from './App';
import { PracticeInfoCardCaseStudy } from './pages/PracticeInfoCardCaseStudy';

// Case study pages live at their own paths (vercel.json rewrites them to index.html).
const isCaseStudy = window.location.pathname.replace(/\/$/, '') === '/case-studies/practice-information-card';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isCaseStudy ? <PracticeInfoCardCaseStudy /> : <App />}
  </StrictMode>,
);
