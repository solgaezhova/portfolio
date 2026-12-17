import { useEffect } from 'react';
import baCompleted from '../assets/case-studies/kaleido/ba-completed-step.webp';
import baEvaluator from '../assets/case-studies/kaleido/ba-evaluator-card.webp';
import baGuide from '../assets/case-studies/kaleido/ba-guide.webp';
import baLetter from '../assets/case-studies/kaleido/ba-letter-note.webp';
import baProgress from '../assets/case-studies/kaleido/ba-progress.webp';
import baRename from '../assets/case-studies/kaleido/ba-rename-plan.webp';
import heroSteps from '../assets/case-studies/kaleido/hero-steps.webp';
import phones from '../assets/case-studies/kaleido/phones.webp';
import kaleidoHome from '../assets/screenshots/project4-kaleido-home.webp';
import { MoreWork } from '../components/MoreWork';
import { ThemeToggle } from '../components/ThemeToggle';
import { PROJECTS } from '../data/content';
import { useTheme } from '../hooks/useTheme';
import './CaseStudy.css';

const project = PROJECTS.find(p => p.title === 'Kaleido')!;

const FACTS = [
  { label: 'MY ROLE', value: 'UX Researcher, Product Designer & Engineer. Solo, building with Claude as my AI builder' },
  { label: 'TIMELINE', value: 'Personal project, Nov–Dec 2026' },
  { label: 'USERS', value: 'Parents of children aged 5–17 who suspect ADHD or dyslexia' },
  { label: 'METHODS', value: 'Social listening, AI-assisted coding, usability testing, MoSCoW prioritization' },
];

const STATS = [
  { value: '42', label: 'parent posts coded into barriers' },
  { value: '12', label: 'iterations, from wireframes to a working app' },
  { value: '6', label: 'usability testers, five of them parents' },
  { value: '10', label: 'Must changes from testing, all shipped' },
];

/** What parents said, from the Reddit coding ledger. The first two come before any evaluation. */
const BARRIERS = [
  { n: 1, quote: 'Is this worth worrying about?', share: 40, posts: 17, early: true, implication: 'Reassuring copy, a “Not sure yet” answer and pediatrician visit prep. Never a diagnosis.' },
  { n: 2, quote: 'Nobody takes me seriously', share: 38, posts: 16, early: true, implication: 'A school request letter that asks for the decision and reasons in writing, and tips for when you’re told to wait.' },
  { n: 3, quote: 'Who do I ask, and for what?', share: 36, posts: 15, early: false, implication: 'One recommended route with reasons, and a Guide that explains evaluation types.' },
  { n: 4, quote: 'How long, how far, how much?', share: 24, posts: 10, early: false, implication: 'Evaluator cards with wait, cost, insurance, telehealth and distance, plus a call script.' },
  { n: 5, quote: 'We have results. Now what?', share: 29, posts: 12, early: false, implication: 'Partly covered by a school follow-up step. A full results explainer is future scope.' },
];

const CHANGED = [
  { was: 'Cost and insurance are the main barrier', evidence: 'Least frequent code (24%)', decision: 'Downgraded to part of finding 4' },
  { was: 'Parents fear the school will learn of a diagnosis', evidence: 'Not found on Reddit', decision: 'Dropped' },
  { was: 'The journey ends at booking', evidence: '29% struggle with results', decision: 'Partly covered; full results support later' },
  { was: 'Not anticipated: parents get dismissed', evidence: '38% of posts', decision: 'Added as finding 2' },
];

const PRINCIPLES = [
  { title: 'One job', text: '“Tell me my next step and who to contact.” Six short questions, one recommended route with reasons, then numbered steps and the people to contact.' },
  { title: 'Never a diagnosis', text: 'Routes are rule-based and transparent. Claims are hedged (“in most states”, “rules vary by state”), and the app never says a child “has” a condition.' },
  { title: 'Privacy by design', text: 'No account and no child’s name. Answers stay on the device, delete after 90 days without use, and are never sent to a school or provider.' },
  { title: 'Designed for stress', text: 'Lexend headings and Atkinson Hyperlegible body text, low-glare colors with no alarm reds, real photos and plain language.' },
  { title: 'Two systems', text: 'The journey crosses healthcare (HIPAA) and schools (FERPA), so the app explains both routes without collecting any records.' },
  { title: 'Accurate information', text: 'Every legal, insurance and statistic claim is checked against official sources. Only the evaluators are fictional, and they’re labeled.' },
];

const ITERATIONS = [
  ['Wireframes', 'Four static screens on a design canvas.'],
  ['Working app', 'Static screens couldn’t test real decisions, so the route now changes with each answer.'],
  ['Pages and empathy', 'Home, My steps and Evaluators became pages; copy reassures parents they’re not alone.'],
  ['Research gap check', 'Added pediatrician visit prep and the Guide; tried and removed a check-in and an observation log.'],
  ['Visual design for stress', 'Dyslexia-friendly type, low-glare colors, clearer sections.'],
  ['Focus', 'Removed parent stories, read-aloud and notes to keep one job and protect privacy.'],
  ['Why Kaleido', 'Real photography and a section that names the gap Kaleido fills.'],
  ['Steps, not a plan', 'Numbered steps ordered for each route, marked done, with a Progress card.'],
  ['Control and clarity', 'Edit answers and Back on every page, a clearer filter bar.'],
  ['Design audit', '3:1 outlines on controls, labels on one line, bigger tap targets.'],
  ['Mobile, accessibility, privacy', 'Checked at 320–375 px with automated tests; stopped asking for the child’s name.'],
  ['Fact check', 'Every claim checked against official sources; fixed TRICARE, Medicaid and SAT details.'],
];

const TESTERS = [
  ['T1', 'Qualitative health researcher; not a parent in this situation'],
  ['T2', 'Parent, 42, considering an ADHD and dyslexia evaluation for a teen'],
  ['T3', 'Parent, 46, adult child with ADHD; has dyslexia and low vision'],
  ['T4', 'Parent, 44, three children; older son has autism'],
  ['T5', 'Parent, 48; son diagnosed with dyslexia, but the school said testing wasn’t enough'],
  ['T6', 'Parent, 38, three children; graphic designer'],
];

/** Usability findings, grouped by severity. */
const TEST_FINDINGS = [
  {
    level: 'High', tone: 'high', meaning: 'Blocks the task or breaks trust',
    items: [
      ['Wants to understand ADHD and dyslexia, and when to worry', '3 of 6'],
      ['Answers lost when opening the evaluation-types explainer', '2 of 6'],
      ['Routes don’t reflect answers: school shown after choosing private', '2 of 6'],
      ['“Plan” reads as a paid subscription', '2 of 6'],
      ['Text too small, contrast too low', '1 of 6 (dyslexia and low vision)'],
      ['No clear next step after “joined the waitlist”', '1 of 6'],
    ],
  },
  {
    level: 'Medium', tone: 'medium', meaning: 'Slows parents down or lowers confidence',
    items: [
      ['Text covered by graphics on desktop and mobile', '2 of 6'],
      ['Jargon: evaluator, IEP, 504', '2 of 6'],
      ['“Created by a mom” reads as less credible than an expert', '1 of 6'],
      ['Home page image looked odd', '1 of 6'],
    ],
  },
  {
    level: 'Low', tone: 'low', meaning: 'Polish',
    items: [
      ['“So many parents are asking the same questions” doesn’t say which', '1 of 6'],
      ['Statistics references shown inline instead of as a list', '1 of 6'],
    ],
  },
];

const WORKED = [
  'Modern, minimal, short and clear design (T6)',
  'Answers saved in the browser and still there the next day (T5)',
  'Testing options, structured steps and wait times explained (T3, T5)',
  'School letter draft, evaluator filters and outside resources (T5)',
  'Pediatrician visit prep and the supportive tone (T1, T3)',
];

const MOSCOW = [
  { tag: 'Must', tone: 'must', count: 10, note: 'All shipped', examples: 'Keep answers, route follows “go private”, higher contrast, completion states, rename “plan”, ADHD and dyslexia Guide' },
  { tag: 'Should', tone: 'should', count: 12, note: '6 shipped, 6 planned', examples: 'Plain-language pass, pediatrician notes, print summary, “All done” screen, about the creator' },
  { tag: 'Could', tone: 'could', count: 4, note: 'Later', examples: 'Reading the report after an evaluation, parent stories, side-by-side compare' },
  { tag: 'Won’t', tone: 'wont', count: 2, note: 'Ruled out', examples: 'Parent community (moderation and privacy), AI symptom checker (too close to medical screening)' },
];

/** Changes after testing, each with the evidence behind it. */
const BEFORE_AFTER = [
  { title: 'Completed steps show what comes next', why: 'In the first version a done step only got a checkmark. Parents come back after acting and need to know what’s next.', what: 'A done step collapses to a dated badge and one line, says what comes next, and keeps Undo visible.', img: baCompleted },
  { title: 'Progress is marked apart from actions', why: 'A tester hit a dead end after “joined the waitlist”, which looked like an action button.', what: 'A separate “Mark your progress” area with choice chips, and different advice for a waitlist and a booked appointment.', img: baProgress },
  { title: 'Evaluator cards say who they suit', why: 'A tester couldn’t tell which evaluator fits her concern, and waits and costs go stale quickly.', what: 'Each card names its evaluation type, adds a “Best if…” line, and says when the wait and cost were last checked.', img: baEvaluator },
  { title: 'The school letter shows its source and limits', why: 'The letter cites a legal timeline and could read as legal advice.', what: 'A note to keep a dated copy, the 60-day rule linked to IDEA (34 CFR §300.301), and “general information, not legal advice”.', img: baLetter },
  { title: '“Plan” became “next steps”', why: 'Two of six testers read “plan” as a paid subscription.', what: 'The tab is “My steps”, the page is “Your next steps”, and “plan” now appears only for insurance plans.', img: baRename },
  { title: 'A Guide on ADHD and dyslexia', why: 'Three of six testers wanted to understand the conditions, and when to worry, before acting.', what: 'Common signs and a “Talk to your pediatrician if…” box for each condition, with sources from CDC, NIMH, NICHD and AAP.', img: baGuide },
];

const ROADMAP = [
  ['Expert review', 'Psychologists check the Guide, red flags and route logic; an advocate reviews the school letter.'],
  ['React and a design system', 'One set of tokens and components, one type scale, Playwright tests for the main routes.'],
  ['Remaining Should items', 'Print summary, “All done” screen, about the creator.'],
  ['Test every route and device', 'Every route, concern, age and insurance answer; iPhone, Android, screen readers.'],
  ['Real evaluators for one city', 'A Houston directory entered by hand with “last checked” dates, then automated from the NPI Registry and payer directories.'],
  ['Insurance help', 'Billing codes to quote and what to ask the insurer, checked against official sources.'],
];

const Dot = () => <span className="case-dot" />;

export function KaleidoCaseStudy() {
  const { theme, toggle } = useTheme();

  useEffect(() => {
    document.title = 'Kaleido — UX case study · Olya Ezhova';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page case case--kaleido">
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
          <span className="eyebrow">PERSONAL PROJECT · UX CASE STUDY</span>
          <h1 className="case-title">{project.title}</h1>
          <p className="case-lede">
            A free web app for parents who wonder whether their child should be evaluated for ADHD or dyslexia. Six
            questions lead to a recommended route, next steps in order, and who to contact.
          </p>
          <dl className="case-facts">
            {FACTS.map(f => (
              <div key={f.label}>
                <dt className="label">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="case-actions">
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-live">↗ Try the app</a>
            <a href="#watch" className="project-github">▶ Watch the flow</a>
          </div>
        </div>
        <div className="case-figure container">
          <img src={heroSteps} alt="Kaleido’s Your next steps page: a recommended route with reasons, numbered steps and progress" />
        </div>
      </header>

      <main className="container case-body">
        <section className="case-section">
          <span className="eyebrow">01 — THE PROBLEM</span>
          <h2 className="case-h2">Parents get stuck long before they reach an evaluator</h2>
          <p>
            Parents who suspect ADHD or dyslexia in a child aged 5–17 don’t know whether their concern justifies an
            evaluation, are often told to wait, and can’t tell who evaluates what or what it will cost. Each delay can mean
            months without support at school.
          </p>
          <p>
            The topic started from my own experience of choosing an evaluation for my child. I wanted to know whether
            other parents hit the same walls.
          </p>
          <div className="case-stats">
            {STATS.map(s => (
              <div key={s.label} className="case-stat">
                <span className="case-stat-value">{s.value}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">02 — RESEARCH</span>
          <h2 className="case-h2">The two most common barriers come before any evaluation</h2>
          <p>
            I ran three rounds of social listening: secondary research in parent forums and expert sources, open-ended
            listening in parent communities, and a coding ledger of 42 Reddit posts from the past year, coded with AI
            assistance. One post can carry several codes.
          </p>
          <div className="case-bars" role="list" aria-label="Share of 42 parent posts that mention each barrier">
            {BARRIERS.map(b => (
              <div key={b.n} className={`case-bar ${b.early ? 'case-bar--early' : ''}`} role="listitem">
                <div className="case-bar-head">
                  <b>{b.n}. “{b.quote}”</b>
                  <span className="case-bar-value">{b.share}% <span>({b.posts} posts)</span></span>
                </div>
                <div className="case-bar-track" aria-hidden="true"><span style={{ width: `${b.share * 2}%` }} /></div>
                <p><span className="label">DESIGN RESPONSE</span> {b.implication}</p>
              </div>
            ))}
          </div>
          <p className="case-hint">
            Highlighted bars: doubt and dismissal, the barriers parents hit before any evaluation. A sixth theme, “Am I
            doing this right?”, came up only in other forums: guilt, isolation and co-parent conflict.
          </p>
          <h3 className="case-h3">What the evidence changed</h3>
          <div className="case-table-wrap">
            <table className="case-table">
              <thead>
                <tr><th scope="col">Early assumption</th><th scope="col">Evidence</th><th scope="col">Decision</th></tr>
              </thead>
              <tbody>
                {CHANGED.map(r => (
                  <tr key={r.was}><td>{r.was}</td><td>{r.evidence}</td><td>{r.decision}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">03 — CONCEPT AND KEY DECISIONS</span>
          <h2 className="case-h2">A next-step finder, not a diagnosis tool</h2>
          <p>
            No single product guides parents from first worry to a booked evaluation. Content sites explain conditions,
            directories list providers, and IEP tools start after a diagnosis. Kaleido covers the step in between.
          </p>
          <div className="case-principles">
            {PRINCIPLES.map(p => (
              <div key={p.title} className="case-principle">
                <b>{p.title}</b>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">04 — BUILDING IT</span>
          <h2 className="case-h2">Twelve iterations, from four wireframes to a working app</h2>
          <p>
            I used Claude as my AI builder. Each iteration came from a critique, a research gap check or an audit, and some
            features were tried and then removed to keep the app focused.
          </p>
          <ol className="case-timeline">
            {ITERATIONS.map(([t, d], i) => (
              <li key={t}>
                <span className="case-built-n">{String(i + 1).padStart(2, '0')}</span>
                <div><b>{t}.</b> {d}</div>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-section">
          <span className="eyebrow">05 — USABILITY TESTING</span>
          <h2 className="case-h2">Six people tested it at home, on their own devices</h2>
          <p>
            Tasks: find what to do first, pick an evaluator, and prepare for the pediatrician visit. Afterwards I asked
            whether the recommendation felt trustworthy, what was confusing, and how the tone felt.
          </p>
          <div className="case-testers">
            {TESTERS.map(([id, who]) => (
              <div key={id} className="case-tester"><span className="case-tester-id">{id}</span><span>{who}</span></div>
            ))}
          </div>
          <h3 className="case-h3">What testers found, by severity</h3>
          <div className="case-severities">
            {TEST_FINDINGS.map(s => (
              <div key={s.level} className={`case-severity case-severity--${s.tone}`}>
                <div className="case-severity-head">
                  <h4 className="case-severity-badge">{s.level}</h4>
                  <span className="case-severity-meaning">{s.meaning}</span>
                </div>
                <ul className="case-test-findings">
                  {s.items.map(([t, n]) => (
                    <li key={t}><span>{t}</span><span className="case-count">{n}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="case-h3">What worked</h3>
          <ul className="case-changes">
            {WORKED.map(w => <li key={w}><span className="case-check" aria-hidden="true">✓</span><span>{w}</span></li>)}
          </ul>
        </section>

        <section className="case-section">
          <span className="eyebrow">06 — PRIORITIZATION</span>
          <h2 className="case-h2">Impact and feasibility, then MoSCoW</h2>
          <p>
            I rated each of 28 items on impact (tester evidence) and feasibility (effort, plus ethical and regulatory
            risk). Two ideas were ruled out on principle, not effort.
          </p>
          <div className="case-moscow">
            {MOSCOW.map(m => (
              <div key={m.tag} className={`case-moscow-col case-moscow--${m.tone}`}>
                <div className="case-moscow-head"><span className="case-moscow-tag">{m.tag}</span><span className="case-moscow-count">{m.count}</span></div>
                <span className="case-moscow-note">{m.note}</span>
                <p>{m.examples}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">07 — BEFORE → AFTER TESTING</span>
          <h2 className="case-h2">What changed after testing</h2>
          <p>Each change below came from testing or a design review. The screenshots show the app before and after.</p>
          <div className="case-ba-list">
            {BEFORE_AFTER.map(x => (
              <article key={x.title} className="case-ba case-ba--split">
                <div className="case-ba-text">
                  <h3 className="case-fix-title">{x.title}</h3>
                  <div className="case-fix-row"><span className="label">WHY</span><p>{x.why}</p></div>
                  <div className="case-fix-row"><span className="label case-after">WHAT CHANGED</span><p>{x.what}</p></div>
                </div>
                <a href={x.img} target="_blank" rel="noopener noreferrer" className="case-zoom case-ba-img" aria-label={`Open the before and after screenshots for “${x.title}” at full size`}>
                  <img src={x.img} alt={`Before and after testing: ${x.title.toLowerCase()}`} loading="lazy" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">08 — MOBILE AND ACCESSIBILITY</span>
          <h2 className="case-h2">Built for a stressed parent on a phone</h2>
          <figure className="case-screen case-mobile">
            <img src={phones} alt="Kaleido on a phone: home, your next steps, evaluators and the Guide" loading="lazy" />
          </figure>
          <ul className="case-changes">
            <li><Dot /><span>WCAG 2.2 AA contrast, including 3:1 outlines on controls, keyboard focus and labelled fields.</span></li>
            <li><Dot /><span>44 px tap targets, and every page checked at 320–375 px wide.</span></li>
            <li><Dot /><span>After testing with a parent who has dyslexia and low vision: darker text (6.4:1 → 8.2:1) and 16 px hints on phones.</span></li>
            <li><Dot /><span>A discreet name and no condition in notifications, so it’s safe on a shared phone.</span></li>
          </ul>
        </section>

        <section className="case-section">
          <span className="eyebrow">09 — WHAT’S NEXT</span>
          <h2 className="case-h2">From prototype to real evaluators</h2>
          <p>
            The biggest challenge is real evaluator data: who tests for what, which ages and insurance plans, and current
            waits and costs. It’s scattered, changes often and is rarely published.
          </p>
          <ol className="case-timeline">
            {ROADMAP.map(([t, d], i) => (
              <li key={t}>
                <span className="case-built-n">{String(i + 1).padStart(2, '0')}</span>
                <div><b>{t}.</b> {d}</div>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-section case-try" id="watch">
          <span className="eyebrow">10 — TRY IT</span>
          <h2 className="case-h2">Watch the flow, then try it yourself</h2>
          <video className="case-video" src="/videos/project4-kaleido-flow.mp4" poster={kaleidoHome} controls muted playsInline preload="metadata">
            A parent answers six questions, sees a recommended route and next steps, then opens Evaluators and the Guide.
          </video>
          <ol>
            <li>Pick your child’s age on the home page.</li>
            <li>Answer the other five questions. Try “We asked, but were told to wait”.</li>
            <li>Read your recommended route, then open Evaluators and the Guide.</li>
          </ol>
          <div className="case-actions">
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-live">↗ Try the app</a>
            <a href="/#projects" className="project-github">← Back to portfolio</a>
          </div>
        </section>
      </main>
      <MoreWork title={project.title} />
    </div>
  );
}
