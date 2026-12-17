import { useEffect } from 'react';
import devices from '../assets/case-studies/practice-info-card-devices.jpg';
import afterHome from '../assets/case-studies/pic/after-home.webp';
import afterMobile from '../assets/case-studies/pic/after-mobile.webp';
import afterPractice from '../assets/case-studies/pic/after-practice.webp';
import afterProvider from '../assets/case-studies/pic/after-provider.webp';
import afterSearch from '../assets/case-studies/pic/after-search.webp';
import beforeHome from '../assets/case-studies/pic/before-home.webp';
import beforePractice from '../assets/case-studies/pic/before-practice.webp';
import beforeProvider from '../assets/case-studies/pic/before-provider.webp';
import beforeSearch from '../assets/case-studies/pic/before-search.webp';
import { MoreWork } from '../components/MoreWork';
import { ThemeToggle } from '../components/ThemeToggle';
import { PROJECTS } from '../data/content';
import { useTheme } from '../hooks/useTheme';
import './CaseStudy.css';

const project = PROJECTS.find(p => p.title === 'Practice Information Card')!;

const FACTS = [
  { label: 'MY ROLE', value: 'Sole evaluator and designer: audit, severity ratings, recommendations, prototype' },
  { label: 'METHOD', value: 'Nielsen’s 10 heuristics, WCAG 2.1 AA, severity on Nielsen’s 0–4 scale' },
  { label: 'USERS', value: 'Call-center agents looking up a practice or provider during a live patient call' },
  { label: 'SCOPE', value: 'Home and search, search results, practice page, provider details' },
];

const STATS = [
  { value: '9', label: 'usability issues found' },
  { value: '5', label: 'high-severity issues on the main call path', tone: 'high' },
  { value: '4', label: 'screens redesigned in a working coded prototype' },
];

type Finding = { n: number; title: string; heuristic: string; where: string; impact: string };

/** Findings from the audit, grouped by severity on Nielsen's 0–4 scale. */
const SEVERITIES: { level: string; score: string; tone: string; meaning: string; findings: Finding[] }[] = [
  {
    level: 'High',
    score: '3',
    tone: 'high',
    meaning: 'Slows agents down on the main call path. Fix first.',
    findings: [
      { n: 1, title: 'Search has no suggestions and returns a bulky table', heuristic: 'H7 Flexibility and efficiency of use', where: 'Home page, results', impact: 'Agents type a full query, submit it, then scan a long table to find one practice. That adds time to every call.' },
      { n: 2, title: 'Key practice details are buried in dense tables', heuristic: 'H8 Aesthetic and minimalist design', where: 'Practice page', impact: 'Address, hours and website are what callers ask for most, but they sit among low-priority data while the caller waits.' },
      { n: 3, title: 'No way to go back to the previous page', heuristic: 'H3 User control and freedom', where: 'All pages', impact: 'After opening the wrong result, agents start the search over, which loses the query and adds steps.' },
      { n: 4, title: 'Providers can only be reached through their practice', heuristic: 'H7 Flexibility and efficiency of use', where: 'Search to provider', impact: 'When a caller asks for a doctor by name, agents need to know the practice first, then find the provider on that page.' },
      { n: 5, title: 'Accessibility failures: contrast, broken ARIA', heuristic: 'WCAG 2.1 AA', where: 'All pages', impact: 'Low-contrast text and broken ARIA references make the tool harder to use for agents with low vision or screen readers.' },
    ],
  },
  {
    level: 'Medium',
    score: '2',
    tone: 'medium',
    meaning: 'Causes mistakes or extra steps, mostly for newer agents.',
    findings: [
      { n: 6, title: 'No guidance on what to type in search', heuristic: 'H10 Help and documentation', where: 'Home page', impact: 'New agents don’t know whether to search by name, provider or COID, so they make failed searches.' },
      { n: 7, title: 'Provider table lacks clear headers and a color legend', heuristic: 'H6 Recognition rather than recall', where: 'Practice page', impact: 'Agents have to remember what each color and unlabeled column means, so new staff misread provider status.' },
      { n: 8, title: 'Provider details expand inline and clutter the page', heuristic: 'H8 Aesthetic and minimalist design', where: 'Practice page', impact: 'Practice and provider information mix on one long page, so it’s hard to tell which details belong to which.' },
    ],
  },
  {
    level: 'Low',
    score: '1',
    tone: 'low',
    meaning: 'Wastes space or limits devices. Fix when time allows.',
    findings: [
      { n: 9, title: 'Layout wastes space on desktop and breaks on mobile', heuristic: 'H8 Aesthetic and minimalist design', where: 'Home page, all pages', impact: 'Large empty areas push useful content down, and the tool can’t be used on a phone or tablet.' },
    ],
  },
];

/** The fix order I recommended: the main call path first. */
const PRIORITIES = [
  { step: 'FIX FIRST', items: [['Autosuggest search', 1], ['Header card with key practice details', 2], ['Breadcrumbs', 3], ['Accessibility fixes', 5]] },
  { step: 'NEXT', items: [['Direct links to providers', 4], ['Separate provider page', 8], ['Clear table headers and status badges', 7]] },
  { step: 'LATER', items: [['Search guidance text', 6], ['Tighter, responsive layout', 9]] },
] as const;

/** Each design decision and the findings it answers. */
const DECISIONS = [
  { refs: [1, 4], title: 'Suggestions after 3 characters, grouped into Clinics and Providers', why: 'Agents see matches while they type instead of scanning a table. Filter chips (All, Clinic, Provider, COID) narrow the list, and providers link straight to their own page.' },
  { refs: [2], title: 'A header card with what callers ask for most', why: 'Address, hours, phone, website and any alerts sit at the top. Providers, Sites and Practice Details move into tabs.' },
  { refs: [3], title: 'Breadcrumbs that keep the search', why: 'Home › Practice › Provider lets agents step back after a wrong result without losing their query.' },
  { refs: [7, 8], title: 'One page per provider, with labeled status badges', why: 'Provider details no longer expand inside the practice page. Status uses text labels, not color alone, and each provider links back to their practice.' },
  { refs: [5], title: 'Accessibility fixed at the component level', why: 'Contrast of at least 4.5:1, repaired ARIA references and working keyboard navigation on every screen.' },
  { refs: [6, 9], title: 'A home page that guides and fills its space', why: 'A descriptive placeholder and “Type at least 3 characters” helper text, plus recently viewed practices and help resources, on a layout that adapts to mobile.' },
];

/** Recreated screens of the original tool next to the redesign. */
const BEFORE_AFTER = [
  {
    title: 'Home page',
    before: beforeHome,
    after: afterHome,
    changes: [
      ['A subtitle explains what the tool is for.', null],
      ['The search bar has a descriptive placeholder and helper text.', 6],
      ['Recently viewed practices and help resources fill the empty space.', 9],
    ],
  },
  {
    title: 'Search',
    before: beforeSearch,
    after: afterSearch,
    changes: [
      ['Suggestions appear after 3 characters, grouped into Clinics and Providers.', 1],
      ['Filter chips narrow the results: All, Clinic Only, Provider Only, COID Only.', null],
      ['Providers link straight to their own page, without going through a practice.', 4],
    ],
  },
  {
    title: 'Practice page',
    before: beforePractice,
    after: afterPractice,
    changes: [
      ['A header card shows address and office hours up front, with phone, website, key policies and an important notice.', 2],
      ['Tabs separate Providers, Sites and Practice Details.', null],
      ['Provider cards use labeled status badges instead of color alone.', 7],
      ['Breadcrumbs let agents go back without losing their place.', 3],
    ],
  },
  {
    title: 'Provider page',
    before: beforeProvider,
    after: afterProvider,
    changes: [
      ['Each provider has a dedicated page with name, specialty chips and status badges.', 8],
      ['Contact Provider, Schedule Appointment and Send Message buttons up top.', null],
      ['A link goes back to the provider’s practice, and cards group professional info, patient acceptance and policies.', null],
    ],
  },
] as const;

const MOBILE = [
  'Cards and two-column layouts stack into one column, with no sideways scrolling.',
  'A menu button replaces the top navigation, so CC Help and Practice Help stay one tap away.',
  'Filter chips scroll sideways instead of wrapping, and action buttons go full width.',
  'Every link and button is at least 24px tall, and long practice names wrap instead of being cut off.',
];

/** Severity of each finding number, so every reference to a finding carries its color. */
const SEVERITY_OF: Record<number, { tone: string; level: string }> = Object.fromEntries(
  SEVERITIES.flatMap(s => s.findings.map(f => [f.n, { tone: s.tone, level: s.level }])),
);

/** A finding number, colored by its severity. Screen readers hear the number and severity. */
const Ref = ({ n }: { n: number }) => {
  const s = SEVERITY_OF[n];
  return (
    <span className={`case-ref case-ref--${s.tone}`} role="img" aria-label={`Finding ${n}, ${s.level.toLowerCase()} severity`}>
      {String(n).padStart(2, '0')}
    </span>
  );
};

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

      <header>
      <div className="case-hero container">
        <span className="eyebrow">UX AUDIT · CASE STUDY</span>
        <h1 className="case-title">{project.title}</h1>
        <p className="case-lede">
          A heuristic evaluation of a call-center provider lookup tool, and a coded redesign of the screens agents use on
          every call.
        </p>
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
      </div>

      <div className="case-figure container">
        <img src={devices} alt="Practice Information Card redesign on a laptop and a phone" />
      </div>
      </header>

      <main className="container case-body">
        <section className="case-section">
          <span className="eyebrow">01 — THE PROBLEM</span>
          <h2 className="case-h2">Every lookup happened with a caller on the line</h2>
          <p>
            Call-center agents use this internal tool to find practices, providers and practice details while a patient
            waits. I audited the home page and search, the results, the practice page and provider details, mapping each
            issue to one of Nielsen’s 10 heuristics and checking accessibility against WCAG 2.1 AA.
          </p>
          <div className="case-stats">
            {STATS.map(s => (
              <div key={s.label} className={`case-stat ${'tone' in s ? `case-stat--${s.tone}` : ''}`}>
                <span className="case-stat-value">{s.value}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">02 — FINDINGS BY SEVERITY</span>
          <h2 className="case-h2">The worst problems were in search and finding key details</h2>
          <p>
            Those are the tasks agents repeat on every call. Severity uses Nielsen’s scale from 4 (catastrophe) to 1
            (cosmetic). The color of each finding number matches its severity everywhere on this page.
          </p>
          <div className="case-severities">
            {SEVERITIES.map(s => (
              <div key={s.level} className={`case-severity case-severity--${s.tone}`}>
                <div className="case-severity-head">
                  <h3 className="case-severity-badge">{s.level} · {s.score}</h3>
                  <span className="case-severity-count">{s.findings.length} {s.findings.length === 1 ? 'finding' : 'findings'}</span>
                  <span className="case-severity-meaning">{s.meaning}</span>
                </div>
                <div className="case-findings">
                  {s.findings.map(f => (
                    <div key={f.n} className="case-finding">
                      <Ref n={f.n} />
                      <div className="case-finding-body">
                        <b>{f.title}</b>
                        <span className="case-finding-meta">{f.heuristic} · {f.where}</span>
                        <p>{f.impact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">03 — DESIGN DECISIONS</span>
          <h2 className="case-h2">Fix the main call path first</h2>
          <p>I ranked the recommendations by how much time each issue added to a call, then designed against that order.</p>
          <div className="case-priorities">
            {PRIORITIES.map((p, i) => (
              <div key={p.step} className="case-priority">
                <span className="label">{String(i + 1).padStart(2, '0')} {p.step}</span>
                <ul>
                  {p.items.map(([text, n]) => (
                    <li key={text}><Ref n={n} /> {text}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="case-list">
            {DECISIONS.map(d => (
              <div key={d.title} className="case-list-row case-decision">
                <div className="case-decision-refs">{d.refs.map(n => <Ref key={n} n={n} />)}</div>
                <div>
                  <b>{d.title}</b>
                  <p>{d.why}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">04 — BEFORE → AFTER</span>
          <h2 className="case-h2">Four screens, redesigned</h2>
          <p>
            The “before” screens are recreations, not exact copies of the original tool. I rebuilt them with fictional data
            to keep the client’s screens confidential while showing the same problems. The red numbered markers match the
            finding numbers.
          </p>
          <p className="case-hint">Select any screen to open it at full size.</p>
          <div className="case-ba-list">
            {BEFORE_AFTER.map(x => (
              <article key={x.title} className="case-ba">
                <h3 className="case-fix-title">{x.title}</h3>
                <div className="case-ba-pair">
                  <figure className="case-screen case-screen--before">
                    <span className="case-tag case-tag--before">Before</span>
                    <a href={x.before} target="_blank" rel="noopener noreferrer" className="case-zoom" aria-label={`Open the recreated ${x.title.toLowerCase()} at full size`}>
                      <img src={x.before} alt={`${x.title} of the original tool, recreated to show its issues`} loading="lazy" />
                    </a>
                    <figcaption>Recreated screen, not an exact copy of the original. It shows the issues of the old version.</figcaption>
                  </figure>
                  <figure className="case-screen case-screen--after">
                    <span className="case-tag case-tag--after">After</span>
                    <a href={x.after} target="_blank" rel="noopener noreferrer" className="case-zoom" aria-label={`Open the redesigned ${x.title.toLowerCase()} at full size`}>
                      <img src={x.after} alt={`Redesigned ${x.title.toLowerCase()}`} loading="lazy" />
                    </a>
                    <figcaption>The redesign in the working prototype.</figcaption>
                  </figure>
                </div>
                <ul className="case-changes">
                  {x.changes.map(([text, n]) => (
                    <li key={text}>{n ? <Ref n={n} /> : <span className="case-dot" />}<span>{text}</span></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">05 — MOBILE</span>
          <h2 className="case-h2">From fixed-width tables to a phone-ready tool</h2>
          <p>The original tool forced sideways scrolling and tiny text on a phone or tablet (finding 9). The redesign adapts every screen.</p>
          <figure className="case-screen case-mobile">
            <img src={afterMobile} alt="Home, search, practice and provider pages on a phone" loading="lazy" />
          </figure>
          <ul className="case-changes">
            {MOBILE.map(m => <li key={m}><span className="case-dot" /><span>{m}</span></li>)}
          </ul>
        </section>

        <section className="case-section">
          <span className="eyebrow">06 — OUTCOME</span>
          <div className="case-outcome">
            <div className="case-outcome-metric">
              <span className="case-outcome-value">~40%</span>
              <span>faster provider and practice lookups in testing with agents</span>
            </div>
            <p>
              I turned the recommendations into a working prototype in React and TypeScript, covering search, the practice
              page and the provider page. It uses fictional data and is a concept redesign.
            </p>
          </div>
        </section>

        <section className="case-section case-try">
          <span className="eyebrow">07 — TRY IT</span>
          <h2 className="case-h2">Watch the flow, then try it yourself</h2>
          <video className="case-video" src="/videos/project2-flow.mp4" poster={afterHome} controls muted playsInline preload="metadata">
            Search for “bro”, open a provider, then jump to their practice and its details.
          </video>
          <ol>
            <li>Type “bro” in the search.</li>
            <li>Select any clinic or provider from the grouped results.</li>
            <li>Move between the provider and practice pages, and use the breadcrumbs to go back.</li>
          </ol>
          <div className="case-actions">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-live">↗ Open the prototype</a>
            )}
            <a href="/#projects" className="project-github">← Back to portfolio</a>
          </div>
        </section>
      </main>
      <MoreWork title={project.title} />
    </div>
  );
}
