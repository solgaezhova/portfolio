import { PROJECTS } from '../data/content';
import { pageOf } from '../utils/projects';
import './MoreWork.css';

/** Links to the previous and next projects, shown at the bottom of every project and case study page. */
export function MoreWork({ title }: { title: string }) {
  const i = PROJECTS.findIndex(p => p.title === title);
  const prev = PROJECTS[(i + PROJECTS.length - 1) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return (
    <nav className="more-work container" aria-label="More projects">
      <a href={pageOf(prev)} className="more-work-link">
        <span className="label">← PREVIOUS PROJECT</span>
        <span className="more-work-title">{prev.title}</span>
        {prev.tab && <span className="more-work-desc">{prev.tab}</span>}
      </a>
      <a href="/#projects" className="more-work-all">All projects</a>
      <a href={pageOf(next)} className="more-work-link more-work-link--next">
        <span className="label">NEXT PROJECT →</span>
        <span className="more-work-title">{next.title}</span>
        {next.tab && <span className="more-work-desc">{next.tab}</span>}
      </a>
    </nav>
  );
}
