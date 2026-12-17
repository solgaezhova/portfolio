import { useEffect, useState } from 'react';
import { MoreWork } from '../components/MoreWork';
import { ProjectDetail } from '../components/ProjectDetail';
import { ProjectHero } from '../components/ProjectHero';
import { ThemeToggle } from '../components/ThemeToggle';
import type { Project } from '../data/types';
import { useTheme } from '../hooks/useTheme';
import './CaseStudy.css';
import './ProjectPage.css';

/** A project's own page, for projects without a separate case study. Laid out like the case studies. */
export function ProjectPage({ project }: { project: Project }) {
  const { theme, toggle } = useTheme();
  const [shot, setShot] = useState(0);

  useEffect(() => {
    document.title = `${project.title} · Olya Ezhova`;
    window.scrollTo(0, 0);
  }, [project]);

  const personal = project.kicker.includes('PERSONAL');
  return (
    <div className="page case project-page">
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
      <ProjectHero
        p={project}
        theme={theme}
        facts={[
          { label: 'MY ROLE', value: project.role },
          { label: 'TYPE', value: project.kicker.split(' · ').map(k => k.charAt(0) + k.slice(1).toLowerCase()).join(' · ').replace(/Hca/g, 'HCA') },
          { label: 'BUILT WITH', value: project.stack.slice(0, 4).join(', ') },
        ]}
        watchHref="#flow"
        onWatch={() => setShot(Math.max(0, project.media.findIndex(x => x.video)))}
      />
      <ProjectDetail p={project} theme={theme} challengeLabel={personal ? 'GOAL' : 'CHALLENGE'} shot={shot} setShot={setShot} />
      <MoreWork title={project.title} />
    </div>
  );
}
