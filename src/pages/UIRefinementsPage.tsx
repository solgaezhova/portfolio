import { useEffect } from 'react';
import mobileAfter from '../assets/case-studies/ui-refinements/mobile-after.webp';
import mobileBefore from '../assets/case-studies/ui-refinements/mobile-before.webp';
import monitorAfter from '../assets/case-studies/ui-refinements/monitor-after.webp';
import monitorBefore from '../assets/case-studies/ui-refinements/monitor-before.webp';
import schedAfter from '../assets/case-studies/ui-refinements/sched-after.webp';
import schedBefore from '../assets/case-studies/ui-refinements/sched-before.webp';
import { MoreWork } from '../components/MoreWork';
import { ThemeToggle } from '../components/ThemeToggle';
import { PROJECTS } from '../data/content';
import { useTheme } from '../hooks/useTheme';
import './CaseStudy.css';

const project = PROJECTS.find(p => p.title === 'UI Refinements')!;

const FACTS = [
  { label: 'MY ROLE', value: project.role },
  { label: 'APPS', value: 'Scheduling, a mobile operations app and a clinic dashboard' },
  { label: 'USERS', value: 'Clinic staff, providers and operations leaders' },
  { label: 'FOCUS', value: 'Readability, hierarchy, color and navigation' },
];

const APPS = [
  {
    letter: 'A',
    title: 'Scheduling system refinement',
    sub: 'Staff and provider scheduling for all clinics',
    before: schedBefore,
    after: schedAfter,
    improvements: [
      { title: 'Readable shift cards', text: 'Time, name and clinic on separate lines instead of one cramped line.' },
      { title: 'Calmer color system', text: 'Soft fills with an accent edge replace saturated full-color bars.' },
      { title: 'More ways to view', text: 'Month, Week, Day, List and Timeline views.' },
      { title: 'Easier sharing', text: 'Export to PDF replaces a plain print button.' },
    ],
  },
  {
    letter: 'B',
    title: 'Mobile operations app refinement',
    sub: 'A phone app for leaders to check clinic activity on the go',
    before: mobileBefore,
    after: mobileAfter,
    improvements: [
      { title: 'Find any clinic fast', text: 'Market view with search across clinics and organizations.' },
      { title: 'One-tap navigation', text: 'Quick tabs for wait times and clinic totals.' },
      { title: 'Table or cards', text: 'Current counts as a sortable table, or cards that read better on a phone.' },
      { title: 'Status at a glance', text: 'Color-coded In Clinic and Out of Clinic summaries, with tap-to-call numbers.' },
    ],
  },
  {
    letter: 'C',
    title: 'Clinic dashboard refinement',
    sub: 'A back-office monitor with real-time clinic metrics',
    before: monitorBefore,
    after: monitorAfter,
    improvements: [
      { title: 'Light, high-contrast layout', text: 'Clear cards replace dark, gauge-heavy screens.' },
      { title: 'Rankings that motivate', text: 'Top 5 by wait time and patient visits, with this clinic highlighted.' },
      { title: 'Context, not just numbers', text: 'Monthly progress toward the goal and a 7-day trend.' },
      { title: 'Targets you can read', text: 'KPI cards with color-coded target bars and change vs. last period.' },
    ],
  },
];

/** Before-and-after refinements of three production apps. */
export function UIRefinementsPage() {
  const { theme, toggle } = useTheme();

  useEffect(() => {
    document.title = 'UI Refinements — before and after · Olya Ezhova';
    window.scrollTo(0, 0);
    // Hidden from the projects list, so keep it out of search results too.
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    return () => robots.remove();
  }, []);

  return (
    <div className="page case case--ui">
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

      <header>
        <div className="case-hero container">
          <span className="eyebrow">{project.kicker}</span>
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
          <p className="ui-note">
            <b>Confidentiality note:</b> I blurred clinic names and replaced personal names and phone numbers on the
            original screenshots. The redesigned screens use mock data.
          </p>
          <nav className="ui-jump" aria-label="Apps on this page">
            {APPS.map(a => (
              <a key={a.letter} href={`#app-${a.letter.toLowerCase()}`}>
                <span className="ui-letter">{a.letter}</span> {a.title.replace(' refinement', '')}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="container case-body">
        {APPS.map(a => (
          <section key={a.letter} className="case-section ui-app" id={`app-${a.letter.toLowerCase()}`}>
            <span className="eyebrow">{a.letter} — BEFORE → AFTER</span>
            <h2 className="case-h2">{a.title}</h2>
            <p className="ui-sub">{a.sub}</p>
            <div className="ui-pair">
              <figure className="ui-shot ui-shot--before">
                <span className="case-tag case-tag--before">Before</span>
                <a href={a.before} target="_blank" rel="noopener noreferrer" aria-label={`Open the original ${a.title.toLowerCase()} screens at full size`}>
                  <img src={a.before} alt={`Original ${a.sub.toLowerCase()}, with names blurred`} loading="lazy" />
                </a>
              </figure>
              <span className="ui-arrow" aria-hidden="true">→</span>
              <figure className="ui-shot ui-shot--after">
                <span className="case-tag case-tag--after">After</span>
                <a href={a.after} target="_blank" rel="noopener noreferrer" aria-label={`Open the refined ${a.title.toLowerCase()} screens at full size`}>
                  <img src={a.after} alt={`Refined ${a.sub.toLowerCase()}, with mock data`} loading="lazy" />
                </a>
              </figure>
            </div>
            <h3 className="label ui-imp-label">KEY IMPROVEMENTS</h3>
            <ul className="ui-imp">
              {a.improvements.map(i => (
                <li key={i.title}>
                  <span className="ui-check" aria-hidden="true">✓</span>
                  <span>
                    <b>{i.title}</b>
                    {i.text}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <MoreWork title={project.title} />
    </div>
  );
}
