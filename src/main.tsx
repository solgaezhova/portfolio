import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles load first so component styles can override them.
import './styles/global.css';
import './styles/dark.css';
import App from './App';
import { KaleidoCaseStudy } from './pages/KaleidoCaseStudy';
import { UrgentCareCaseStudy } from './pages/UrgentCareCaseStudy';
import { MotaCaseStudy } from './pages/MotaCaseStudy';
import { UIRefinementsPage } from './pages/UIRefinementsPage';
import { ProjectPage } from './pages/ProjectPage';
import { projectBySlug } from './utils/projects';
import { PracticeInfoCardCaseStudy } from './pages/PracticeInfoCardCaseStudy';

// Case study pages live at their own paths (vercel.json rewrites them to index.html).
const CASE_STUDIES: Record<string, () => JSX.Element> = {
  '/case-studies/practice-information-card': PracticeInfoCardCaseStudy,
  '/case-studies/kaleido': KaleidoCaseStudy,
  '/case-studies/urgent-care': UrgentCareCaseStudy,
  '/case-studies/mota': MotaCaseStudy,
  '/projects/ui-refinements': UIRefinementsPage,
};
const path = window.location.pathname.replace(/\/$/, '');
const CaseStudy = CASE_STUDIES[path];
// Projects without a case study have a page at /projects/<slug>.
const project = path.startsWith('/projects/') ? projectBySlug(path.slice('/projects/'.length)) : undefined;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {CaseStudy ? <CaseStudy /> : project ? <ProjectPage project={project} /> : <App />}
  </StrictMode>,
);
