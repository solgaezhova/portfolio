import { useEffect } from 'react';
import { MoreWork } from '../components/MoreWork';
import { ProjectDetail } from '../components/ProjectDetail';
import { ThemeToggle } from '../components/ThemeToggle';
import type { Project } from '../data/types';
import { useTheme } from '../hooks/useTheme';
import './CaseStudy.css';
import './ProjectPage.css';

/** A project's own page, for projects without a separate case study. */
export function ProjectPage({ project }: { project: Project }) {
  const { theme, toggle } = useTheme();

  useEffect(() => {
    document.title = `${project.title} · Olya Ezhova`;
    window.scrollTo(0, 0);
  }, [project]);

  return (
    <div className="page project-page">
      <nav className="nav">
        <div className="nav-bar">
          <a href="/" className="nav-brand">
            <span className="nav-logo">OE</span>
            Olya Ezhova
          </a>
          <div className="nav-actions">
            <a href="/#projects" className="case-back">← Back to portfolio</a>
            <ThemeToggle theme={theme} onToggle={toggle} />
          </div>
        </div>
      </nav>
      <main className="container project-page-body">
        <ProjectDetail p={project} theme={theme} challengeLabel={project.kicker.includes('PERSONAL') ? 'GOAL' : 'CHALLENGE'} />
      </main>
      <MoreWork title={project.title} />
    </div>
  );
}
