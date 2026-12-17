import { useEffect } from 'react';
import devices from '../assets/case-studies/practice-info-card-devices.jpg';
import { ThemeToggle } from '../components/ThemeToggle';
import { PROJECTS } from '../data/content';
import { useTheme } from '../hooks/useTheme';
import './CaseStudy.css';

const project = PROJECTS.find(p => p.title === 'Practice Information Card')!;

const FACTS = [
  { label: 'MY ROLE', value: 'UX Researcher & UI/UX Designer' },
  { label: 'TYPE', value: 'Redesign of an internal app' },
  { label: 'USERS', value: 'Call-center agents and clinic staff' },
  { label: 'OUTCOME', value: '~40% faster lookups in testing with agents' },
];

/** Each problem with the old app, paired with the change that fixed it. */
const FIXES = [
  {
    title: 'Search',
    before: 'Search only worked with an exact name.',
    after: 'Suggestions after 3 characters, grouped into clinics and providers, with filter chips.',
  },
  {
    title: 'Navigation',
    before: 'No direct path between a provider and their practice, and no easy way back.',
    after: 'Direct links between provider and practice pages, and breadcrumbs to go back.',
  },
  {
    title: 'Clearer pages',
    before: 'Key details were buried in dense tables.',
    after: 'Summary cards and tabs, so the most-needed information comes first.',
  },
  {
    title: 'Accessibility',
    before: 'Contrast, ARIA and keyboard navigation issues.',
    after: 'Fixed contrast, ARIA and keyboard issues to meet WCAG.',
  },
];

const TRY_IT = [
  'Start typing “bro” in the search.',
  'Open Dr. Brown or the clinic from the grouped results.',
  'Move between the provider and clinic pages in either direction.',
];

export function PracticeInfoCardCaseStudy() {
  const { theme, toggle } = useTheme();

  useEffect(() => {
    document.title = 'Practice Information Card — UX case study · Olya Ezhova';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page case">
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

      <header className="case-hero container">
        <span className="eyebrow">UX CASE STUDY</span>
        <h1 className="case-title">{project.title}</h1>
        <p className="case-lede">{project.desc}</p>
        <dl className="case-facts">
          {FACTS.map(f => (
            <div key={f.label}>
              <dt className="label">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        {project.live && (
          <div className="case-actions">
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-live">↗ Open the prototype</a>
          </div>
        )}
      </header>

      <div className="case-figure container">
        <img src={devices} alt="Practice Information Card redesign on a laptop and a phone" />
      </div>

      <main className="container case-body">
        <section className="case-section">
          <span className="eyebrow">01 — THE PROBLEM</span>
          <h2 className="case-h2">Finding the right provider took too long</h2>
          <p>
            Call-center agents and clinic staff use this internal app to look up providers, services and practice details while a
            patient is on the line. The old experience was hard to scan, so every lookup slowed the call down.
          </p>
        </section>

        <section className="case-section">
          <span className="eyebrow">02 — WHAT I CHANGED</span>
          <h2 className="case-h2">Four fixes, each tied to a real pain point</h2>
          <div className="case-fixes">
            {FIXES.map(f => (
              <div key={f.title} className="case-fix">
                <span className="case-fix-title">{f.title}</span>
                <div className="case-fix-row">
                  <span className="label">BEFORE</span>
                  <p>{f.before}</p>
                </div>
                <div className="case-fix-row">
                  <span className="label case-after">AFTER</span>
                  <p>{f.after}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">03 — KEY DESIGN DECISIONS</span>
          <div className="case-list">
            {project.challenges.map(c => (
              <div key={c.title} className="case-list-row">
                <b>{c.title}:</b> {c.text}
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">04 — WHAT I DID</span>
          <div className="case-list">
            {project.built.map((b, i) => (
              <div key={b} className="case-list-row case-built">
                <span className="case-built-n">{String(i + 1).padStart(2, '0')}</span>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">05 — OUTCOME</span>
          <div className="case-outcome">
            <div className="case-outcome-metric">
              <span className="case-outcome-value">~40%</span>
              <span>faster provider and practice lookups in testing with agents</span>
            </div>
            <p>{project.biz}</p>
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">06 — SCREENS</span>
          <div className="case-screens">
            {project.media.filter(m => m.src).map(m => (
              <figure key={m.caption} className="case-screen">
                <img src={m.src} alt={m.caption} loading="lazy" />
                <figcaption>{m.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="case-section case-try">
          <span className="eyebrow">07 — TRY IT</span>
          <ol>
            {TRY_IT.map(s => <li key={s}>{s}</li>)}
          </ol>
          <div className="case-actions">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-live">↗ Open the prototype</a>
            )}
            <a href="/#projects" className="project-github">← Back to portfolio</a>
          </div>
        </section>
      </main>
    </div>
  );
}
