import { LISTED_PROJECTS as PROJECTS } from '../data/content';
import type { Theme } from '../hooks/useTheme';
import { coverOf, flowOf, pageOf } from '../utils/projects';
import './Projects.css';

/** Selected work: every project visible at once, each card opening its case study or project page. */
export function Projects({ theme }: { narrow?: boolean; theme: Theme }) {
  return (
    <section id="projects" className="projects">
      <div className="container projects-inner">
        <div className="projects-head">
          <div className="stack-16">
            <span className="eyebrow">02 — PROJECTS</span>
            <h2 className="section-title">Selected work</h2>
          </div>
          <p className="projects-intro">
            Six projects in healthcare and beyond. Four include a full case study with research, design decisions and results.
          </p>
        </div>

        <ul className="project-grid">
          {PROJECTS.map((p, i) => (
            <li key={p.title} className={`project-card ${p.caseStudy ? 'project-card--case' : ''}`}>
              <a href={pageOf(p)} className="project-card-link">
                <div className="project-card-cover">
                  <div className="card-laptop" aria-hidden="true">
                    <div className="card-laptop-lid">
                      <div className="card-laptop-screen">
                        <img src={coverOf(p, theme)} alt="" loading="lazy" />
                      </div>
                    </div>
                    <div className="card-laptop-base" />
                  </div>
                </div>
                <div className="project-card-body">
                  <span className="project-card-meta">
                    <span className="project-card-n">{String(i + 1).padStart(2, '0')}</span>
                    {p.caseStudy && <span className="project-card-badge">Case study</span>}
                  </span>
                  <h3 className="project-card-title">{p.title}</h3>
                  {p.tab && <p className="project-card-desc">{p.tab}</p>}
                  <dl className="project-card-facts">
                    {p.client && <div><dt>Client</dt><dd>{p.client}</dd></div>}
                    <div><dt>Type</dt><dd>{p.type ?? p.kicker}</dd></div>
                    {p.role && <div><dt>Role</dt><dd>{p.role}</dd></div>}
                  </dl>
                  {(p.live || flowOf(p)) && (
                    <span className="project-card-includes">
                      {p.live && <span className="project-card-tag">↗ Live demo</span>}
                      {flowOf(p) && <span className="project-card-tag">▶ Flow video</span>}
                    </span>
                  )}
                  <span className="project-card-cta">
                    {p.caseStudy ? 'Read case study' : 'View project'} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
