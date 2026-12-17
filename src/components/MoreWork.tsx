import { PROJECTS } from '../data/content';
import { coverOf, pageOf } from '../utils/projects';
import './MoreWork.css';

/**
 * End of every project and case study page: one clear "next project" card,
 * with the previous project and the full list as quieter links.
 */
export function MoreWork({ title }: { title: string }) {
  const i = PROJECTS.findIndex(p => p.title === title);
  const n = PROJECTS.length;
  const prev = PROJECTS[(i + n - 1) % n];
  const next = PROJECTS[(i + 1) % n];
  const pad = (k: number) => String(k + 1).padStart(2, '0');
  return (
    <nav className="more-work container" aria-label="More projects">
      <div className="more-work-head">
        <span className="eyebrow">KEEP EXPLORING</span>
        <span className="more-work-count">Project {i + 1} of {n}</span>
      </div>

      <a href={pageOf(next)} className="more-work-next">
        <span className="more-work-cover" aria-hidden="true">
          <img src={coverOf(next)} alt="" loading="lazy" />
        </span>
        <span className="more-work-body">
          <span className="label">NEXT PROJECT · {pad((i + 1) % n)}</span>
          <span className="more-work-title">{next.title}</span>
          {next.tab && <span className="more-work-desc">{next.tab}</span>}
          <span className="more-work-cta">
            {next.caseStudy ? 'Read case study' : 'View project'} <span aria-hidden="true">→</span>
          </span>
        </span>
      </a>

      <div className="more-work-foot">
        <a href={pageOf(prev)} className="more-work-prev">
          <span aria-hidden="true">←</span>
          <span>
            <span className="label">PREVIOUS · {pad((i + n - 1) % n)}</span>
            <span className="more-work-prev-title">{prev.title}</span>
          </span>
        </a>
        <a href="/#projects" className="more-work-all">
          <span className="more-work-grid" aria-hidden="true"><i /><i /><i /><i /></span>
          See all {n} projects
        </a>
      </div>
    </nav>
  );
}
