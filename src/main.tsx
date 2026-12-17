import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles load first so component styles can override them.
import './styles/global.css';
import './styles/dark.css';
import App from './App';
import { KaleidoCaseStudy } from './pages/KaleidoCaseStudy';
import { PracticeInfoCardCaseStudy } from './pages/PracticeInfoCardCaseStudy';

// Case study pages live at their own paths (vercel.json rewrites them to index.html).
const CASE_STUDIES: Record<string, () => JSX.Element> = {
  '/case-studies/practice-information-card': PracticeInfoCardCaseStudy,
  '/case-studies/kaleido': KaleidoCaseStudy,
};
const CaseStudy = CASE_STUDIES[window.location.pathname.replace(/\/$/, '')];

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {CaseStudy ? <CaseStudy /> : <App />}
  </StrictMode>,
);
