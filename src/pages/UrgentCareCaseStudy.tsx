import { useEffect } from 'react';
import demoPoster from '../assets/posters/project1-demo-poster.webp';
import searchResults from '../assets/screenshots/project1-screenshot2-search-results.png';
import nearbyClinics from '../assets/screenshots/project1-screenshot3-nearby-clinics.png';
import mapView from '../assets/screenshots/project1-screenshot4-map-view.png';
import { MoreWork } from '../components/MoreWork';
import { ProjectHero } from '../components/ProjectHero';
import { ThemeToggle } from '../components/ThemeToggle';
import { PROJECTS } from '../data/content';
import { useTheme } from '../hooks/useTheme';
import './CaseStudy.css';

const project = PROJECTS.find(p => p.title === 'Urgent Care Services Dashboard')!;

const FACTS = [
  { label: 'MY ROLE', value: 'Product Designer & Frontend Engineer. Designed it end to end, then built the frontend' },
  { label: 'TIMELINE', value: 'About 2 weeks from concept to production' },
  { label: 'USERS', value: 'Call-center staff, clinic managers and operational leads' },
  { label: 'BUILT WITH', value: 'Figma Make, React 18, TypeScript, Vite, HCA’s Neutron design system, Azure Maps' },
];

const STATS = [
  { value: '330+', label: 'urgent care clinics, all on the dashboard at launch' },
  { value: '5,000+', label: 'people a day use HCA urgent care apps I built' },
  { value: '~30%', label: 'faster clinic and service lookups (team estimate)' },
  { value: '~2 wks', label: 'from first design to production' },
];

const NEEDS = [
  ['Which clinic can do it?', 'Find a clinic that has staff certified for the service the patient needs.'],
  ['When?', 'See the hours that service is covered today, and tomorrow if today doesn’t work.'],
  ['What if not here?', 'Get alternatives nearby when the chosen clinic can’t help.'],
];

const DECISIONS = [
  {
    title: 'One search: clinic + service',
    why: 'Agents start from what the caller says: “I’m near Cypress and need a blood test.”',
    what: 'Two fields with type-ahead clinic search answer the question in one step, instead of a call to each clinic.',
    img: searchResults,
    alt: 'Search for a clinic and a service, with the service hours for today',
  },
  {
    title: 'Check Tomorrow, one click away',
    why: 'If today is full, the next question is almost always “what about tomorrow?”',
    what: 'A single button re-runs the search for the next day, so the agent can offer the patient a time that suits them.',
    img: '',
    alt: '',
  },
  {
    title: 'Nearby clinics, sorted by distance',
    why: 'For a patient, the closest clinic that can help is the best answer.',
    what: 'Alternatives within 20 miles appear only when asked for, closest first, each with hours, address and phone.',
    img: nearbyClinics,
    alt: 'Nearby clinics listed by distance, each with its service hours, address and phone',
  },
  {
    title: 'List and map, side by side',
    why: 'Agents compare details in a list, but patients think in places: “Is that near the highway?”',
    what: 'The same results show on an Azure map, so the agent can describe where a clinic is.',
    img: mapView,
    alt: 'Nearby clinics on a map with a popup showing hours, address and phone',
  },
];

const RULES = [
  'Only clinics within 20 miles of the chosen clinic count as nearby.',
  'Overnight and multi-day shifts are cut to the selected day, so a night shift doesn’t show as all-day cover.',
  'At clinics that aren’t open 24 hours, cover starts when the clinic opens, at 8:00 AM.',
  'Overlapping shifts merge into clean time windows, and gaps in cover show as gaps.',
];

const ROLES = [
  ['Me', 'Designed the whole experience in Figma Make, got it approved by stakeholders, then built the React frontend and its logic. I also defined the data structure the API returns.'],
  ['Director of Urgent Care', 'Brought the needs of the operations team and call center, and reviewed the design.'],
  ['Backend developer', 'Built the APIs and the database queries behind them.'],
];

const NEXT = [
  ['Measure it', 'The 30% is an estimate. Timing real lookups before and after would turn it into a measured result.'],
  ['Hear from agents directly', 'Research went through the director. Sitting with agents on live calls would surface needs that don’t reach leadership.'],
];

const Dot = () => <span className="case-dot" />;

export function UrgentCareCaseStudy() {
  const { theme, toggle } = useTheme();

  useEffect(() => {
    document.title = 'Urgent Care Services Dashboard — case study · Olya Ezhova';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page case case--urgent">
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
        eyebrow="HCA HEALTHCARE · PRODUCTION APP · CASE STUDY"
        lede="A lookup tool for urgent care call-center agents: pick a clinic and a service to see who can help today or tomorrow, plus nearby options, instead of calling clinics one by one."
        facts={FACTS}
        watchHref="#watch"
      />

      <main className="container case-body">
        <section className="case-section">
          <span className="eyebrow">01 — THE PROBLEM</span>
          <h2 className="case-h2">Agents called clinics one by one</h2>
          <p>
            When a patient called HCA’s urgent care call center, the agent had to find a clinic that could provide the
            service they needed, such as a lab test or an X-ray. Whether a clinic can do it depends on who is working: the
            service needs a staff member certified for it, on shift at that time.
          </p>
          <p>
            Agents had no way to see that. They phoned clinics one at a time and asked, while the patient waited on the line.
          </p>
          <div className="case-stats">
            {STATS.map(s => (
              <div key={s.label} className="case-stat">
                <span className="case-stat-value">{s.value}</span>
                <span className="case-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">02 — USERS AND NEEDS</span>
          <h2 className="case-h2">Three questions on every call</h2>
          <p>
            The main users are call-center staff, with clinic managers and operational leads using it too. I gathered
            requirements through the Director of Urgent Care, who worked with the operations team every day. Every call
            came down to three questions:
          </p>
          <div className="case-principles">
            {NEEDS.map(([t, d]) => (
              <div key={t} className="case-principle">
                <b>{t}</b>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">03 — KEY DESIGN DECISIONS</span>
          <h2 className="case-h2">Designed around the caller, not the database</h2>
          <p>
            I designed the whole flow in Figma Make, using HCA’s Neutron design system so it would look and behave like the
            company’s other tools. Each decision kept the patient’s convenience in mind.
          </p>
          <div className="case-ba-grid">
            {DECISIONS.filter(d => d.img).map(d => (
              <article key={d.title} className="case-ba-mini">
                <a href={d.img} target="_blank" rel="noopener noreferrer" className="case-zoom case-ba-img" aria-label={`Open the screenshot for “${d.title}” at full size`}>
                  <img src={d.img} alt={d.alt} loading="lazy" />
                </a>
                <h3 className="case-fix-title">{d.title}</h3>
                <p>{d.why} {d.what}</p>
              </article>
            ))}
          </div>
          <ul className="case-changes">
            {DECISIONS.filter(d => !d.img).map(d => (
              <li key={d.title}><Dot /><span><b>{d.title}.</b> {d.why} {d.what}</span></li>
            ))}
          </ul>
        </section>

        <section className="case-section">
          <span className="eyebrow">04 — HOW IT WORKS</span>
          <h2 className="case-h2">From shift schedules to a clear answer</h2>
          <p>
            Availability isn’t stored anywhere as such. It has to be worked out from staff certifications and the shift
            schedule. I defined the data structure the API returns, so the frontend gets ready-to-show time windows instead
            of raw shifts.
          </p>
          <div className="case-arch" role="img" aria-label="Data flow: the agent searches in the React app, which calls the REST API, which combines clinic and staff data with the shift schedule. Azure Maps draws the map.">
            <div className="case-arch-box"><b>Agent</b><span>Picks a clinic, a service and a day</span></div>
            <span className="case-arch-arrow" aria-hidden="true">→</span>
            <div className="case-arch-box case-arch-box--me"><b>React app</b><span>Search, results, clinic cards, map. Caches each search</span></div>
            <span className="case-arch-arrow" aria-hidden="true">→</span>
            <div className="case-arch-box"><b>REST API</b><span>Certified staff on shift, as time windows, plus clinics within 20 miles</span></div>
            <span className="case-arch-arrow" aria-hidden="true">→</span>
            <div className="case-arch-box"><b>Data</b><span>Clinics, staff certifications and the shift schedule</span></div>
          </div>
          <p className="case-hint">Highlighted: the part I built. Azure Maps draws the map from the same results.</p>
          <h3 className="case-h3">The availability rules</h3>
          <ul className="case-changes">
            {RULES.map(r => <li key={r}><Dot /><span>{r}</span></li>)}
          </ul>
          <h3 className="case-h3">Frontend details</h3>
          <ul className="case-changes">
            <li><Dot /><span>Results are cached per clinic, service and date, so switching back and forth or checking tomorrow doesn’t wait on the API again.</span></li>
            <li><Dot /><span>Clear loading, empty and error states, with an error page that explains what to do.</span></li>
            <li><Dot /><span>Built with React 18, TypeScript and Vite, covered by frontend tests, and released through CI/CD pipelines.</span></li>
            <li><Dot /><span>Accessible and responsive, from a desktop at the call center to a phone.</span></li>
          </ul>
        </section>

        <section className="case-section">
          <span className="eyebrow">05 — MY ROLE AND TEAM</span>
          <h2 className="case-h2">Designed it, then built it</h2>
          <ol className="case-timeline">
            {ROLES.map(([t, d], i) => (
              <li key={t}>
                <span className="case-built-n">{String(i + 1).padStart(2, '0')}</span>
                <div><b>{t}.</b> {d}</div>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-section">
          <span className="eyebrow">06 — LAUNCH</span>
          <h2 className="case-h2">Tested, then rolled out to every clinic</h2>
          <p>
            The dashboard was tested first, then launched across HCA’s whole urgent care network of 330+ clinics. Stakeholder
            feedback was very positive. Agents now answer “where can I get this done?” with one search instead of a round of
            phone calls, about 30% faster by the team’s estimate.
          </p>
        </section>

        <section className="case-section">
          <span className="eyebrow">07 — WHAT I’D DO NEXT</span>
          <h2 className="case-h2">Next steps</h2>
          <ol className="case-timeline">
            {NEXT.map(([t, d], i) => (
              <li key={t}>
                <span className="case-built-n">{String(i + 1).padStart(2, '0')}</span>
                <div><b>{t}.</b> {d}</div>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-section case-try" id="watch">
          <span className="eyebrow">08 — TRY IT</span>
          <h2 className="case-h2">Watch the flow, then try it yourself</h2>
          <video className="case-video" src="/videos/project1-recording.mp4" poster={demoPoster} controls muted playsInline preload="metadata">
            An agent searches a clinic and a service, checks today and tomorrow, then views nearby clinics as a list and on the map.
          </video>
          <p className="case-hint">{project.demo?.note}</p>
          {project.demo && <ol>{project.demo.steps.map(s => <li key={s}>{s}</li>)}</ol>}
          <div className="case-actions">
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-live">↗ {project.liveLabel}</a>
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-github">Code on GitHub</a>}
          </div>
        </section>
      </main>
      <MoreWork title={project.title} />
    </div>
  );
}
