import { useEffect } from 'react';
import roadmapBefore from '../assets/case-studies/mota/roadmap-before.webp';
import roadmapAfter from '../assets/case-studies/mota/roadmap-after.webp';
import afterPhone from '../assets/mobile/mota.webp';
import statesImg from '../assets/case-studies/mota/states.webp';
import statePlanned from '../assets/case-studies/mota/state-planned.webp';
import stateScheduled from '../assets/case-studies/mota/state-scheduled.webp';
import stateCompleted from '../assets/case-studies/mota/state-completed.webp';
import { MoreWork } from '../components/MoreWork';
import { ProjectHero } from '../components/ProjectHero';
import { ThemeToggle } from '../components/ThemeToggle';
import { PROJECTS } from '../data/content';
import { useTheme } from '../hooks/useTheme';
import './CaseStudy.css';

const project = PROJECTS.find(p => p.caseStudy === '/case-studies/mota')!;

/** Randi's words, from the testimonials, without the bold markers. */
const RANDI = (
  <>
    Olya did a tremendous job <mark>helping refine a key community-building feature</mark> for us on MOTA. She took a
    thoughtful, thorough approach that was both <mark>user-centric and helped push our business objectives forward</mark>.
    Her work was not only tremendously helpful in getting us to focus our efforts but also <mark>yielded the right
    outcomes in our funnel</mark>.
  </>
);

const FACTS = [
  { label: 'MY ROLE', value: 'UX Consultant. Hands-on testing, UX audit, product recommendations and a design concept' },
  { label: 'CLIENT', value: 'MOTA, a digital companion for women navigating hereditary cancer risk' },
  { label: 'SCOPE', value: 'Care roadmap and the AI Story Guide, both on desktop' },
  { label: 'OUTCOME', value: 'Most Story Guide recommendations adopted' },
];

const STATS = [
  { value: '10', label: 'roadmap findings, ranked by impact' },
  { value: '4', label: 'care states I designed, from recommended to completed' },
  { value: '6', label: 'groups of AI Story Guide recommendations' },
  { value: 'Most', label: 'Story Guide recommendations adopted' },
];

/** Four of the five major roadmap findings, as problem → fix. */
const FINDINGS = [
  ['Hierarchy could be clearer', 'Cards carry the same weight, so users scan the whole list.', 'A summary at the top and clear timing: action now, due soon, later.'],
  ['Mixed action types', 'Screenings, decisions and support sit in one list.', 'Separate groups for screening, decisions and support.'],
  ['Planned looks like booked', '“Schedule This Action” suggests MOTA books the visit.', 'Separate Plan, Mark as scheduled and Mark as completed.'],
  ['“Mark as done” can’t be undone', 'Its meaning is unclear, and a mistake can’t be reversed.', '“Mark as completed”, with Undo.'],
];

const STATES = [
  { img: statesImg, title: 'Four states', alt: 'Recommended, Planned, Scheduled and Completed, each with its next step. Every step can be edited or undone.' },
  { img: statePlanned, title: 'Planned: intent, not an appointment', alt: 'A planned annual breast MRI with a target date, not booked yet, and questions to ask the doctor' },
  { img: stateScheduled, title: 'Scheduled: prepare for the visit', alt: 'A scheduled genetic counseling visit with date, provider, location, reminder and questions to ask' },
  { img: stateCompleted, title: 'Completed: a record, not a strike-through', alt: 'Completed actions saved with date, provider and result; recurring ones show the next due date' },
];

/** Story Guide flow, step by step, as tested on desktop. */
const FLOW = [
  ['Stories page', 'Browse members’ stories, then select “Tell My Story”.'],
  ['Choose how to start', 'Two ways to begin. I chose “Be interviewed” by the AI guide.'],
  ['Interview', '10 topics, about 10 minutes, no writing required.'],
  ['AI draft', 'The AI turns the answers into a story to review and edit.'],
  ['Polish and submit', '“Polish” improves the wording. The story stays private until published.'],
];

/** Story Guide findings: title, issue, recommendation, where in the flow. */
const STORY = [
  ['Hard to read and to reach', 'A tall hero pushes stories down, very light filter labels don’t look clickable, and the floating “Tell My Story” button can cover content. Supporting text and placeholders have low contrast.', 'A shorter hero, clear filter controls, a button that never covers content, and WCAG AA contrast throughout.', 'Steps 1 and 3'],
  ['Privacy and drafts aren’t clear', 'The note about the AI provider sits below both options instead of next to “Be interviewed”, and it’s unclear whether an unfinished story is saved.', 'Put the note next to “Be interviewed”, explain how answers are stored, and add “Resume my story” when a draft exists.', 'Steps 2 and 5'],
  ['No way back to earlier answers', 'After “Next topic”, earlier questions can’t be reopened, so one early click loses the chance to add context. The thin progress bar makes it hard to tell how far along you are.', 'Let people return to any question and edit answers, and make progress clearly visible.', 'Step 3'],
  ['The draft reads like separate answers', 'The AI drops each answer under a preset heading, so the draft reads like a transcript, not a story. “Polish” fixes grammar but doesn’t connect the parts.', 'Show an example story first, explain that answers become one first-person story, and have the AI write it with natural transitions.', 'Steps 4 and 5'],
];

/** Numbered markers on the roadmap screens; numbers match the findings. [n, left %, top %] */
type Pin = [number, number, number];
const BEFORE_PINS: Pin[] = [[1, 22.8, 38], [2, 39, 32.6], [3, 75.5, 71.8], [4, 75.5, 53.8]];
const AFTER_PINS: Pin[] = [[1, 25.2, 20.7], [2, 55.5, 83.5], [3, 75.5, 14.1], [4, 74.5, 26.8]];

const Pins = ({ pins, kind }: { pins: Pin[]; kind: 'before' | 'after' }) => (
  <>
    {pins.map(([n, x, y]) => (
      <span key={n} className={`mota-pin mota-pin--${kind}`} style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">{n}</span>
    ))}
  </>
);

const Zoom = ({ src, alt, label, pins }: { src: string; alt: string; label: string; pins?: Pin[] }) => (
  <a href={src} target="_blank" rel="noopener noreferrer" className="case-zoom mota-ba-img" aria-label={`Open ${label} at full size`}>
    <img src={src} alt={alt} loading="lazy" />
    {pins && <Pins pins={pins} kind="before" />}
  </a>
);

const FixList = ({ rows, tag }: { rows: string[][]; tag?: string }) => (
  <ol className="mota-fixes">
    {rows.map(([t, problem, fix, where], i) => (
      <li key={t} className="mota-fix">
        <div className="mota-fix-head">
          <span className="mota-fix-n" aria-hidden="true">{i + 1}</span>
          <h4 className="mota-fix-title">{t}</h4>
          {tag && <span className="mota-fix-tag">{tag}</span>}
          {where && <span className="mota-fix-tag mota-fix-tag--where">{where}</span>}
        </div>
        <div className="mota-fix-block mota-fix-problem">
          <span className="mota-fix-label">Issue</span>
          <p>{problem}</p>
        </div>
        <div className="mota-fix-block mota-fix-fix">
          <span className="mota-fix-label">Recommendation</span>
          <p>{fix}</p>
        </div>
      </li>
    ))}
  </ol>
);

export function MotaCaseStudy() {
  const { theme, toggle } = useTheme();

  useEffect(() => {
    document.title = 'MOTA Care Roadmap & Story Guide — case study · Olya Ezhova';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page case case--mota">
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
        eyebrow="MOTA · UX AUDIT · DESIGN CONCEPT · CASE STUDY"
        lede={<>MOTA is a digital companion for women navigating hereditary cancer risk, such as a BRCA gene change. I tested it hands-on, as a user and from a product perspective, then turned what I found into ranked recommendations and a design concept. <span className="phero-lede-strong">The redesigned screens are my design concept, with sample data.</span></>}
        facts={FACTS}
        watchHref="#roadmap"
      />

      <main className="container case-body">
        <section className="case-section">
          <span className="eyebrow">01 — THE RESULT</span>
          <h2 className="case-h2">A review I started that led to a second one</h2>
          <p>
            I reviewed the care roadmap on my own initiative. MOTA found it very useful and asked me to evaluate its new AI
            Story Guide, then adopted most of those recommendations.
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

        <section className="case-section" id="roadmap">
          <span className="eyebrow">02 — CARE ROADMAP</span>
          <h2 className="case-h2">Making the care plan easier to act on</h2>
          <p>
            The roadmap is MOTA’s personal care plan: screenings, specialist visits and decisions, based on a person’s
            BRCA result. I went through it as a user would, logged 10 issues and ranked them by impact. Then I designed a
            concept that answers the biggest ones. <b>The numbers on both screens match the findings below.</b>
          </p>
          <div className="mota-pair">
            <figure>
              <span className="mota-pair-label">Before</span>
              <Zoom src={roadmapBefore} pins={BEFORE_PINS} label="the current roadmap" alt="MOTA’s roadmap before, on desktop: tabs, a guidelines note, then three High Priority cards that all look alike, each with several buttons and Mark as done" />
              <figcaption>Useful guidance, but a long list where every card looks equally urgent, and each one has its own stack of buttons.</figcaption>
            </figure>
            <span className="mota-pair-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
            <figure>
              <span className="mota-pair-label mota-pair-label--after">After · my concept</span>
              <a href={roadmapAfter} target="_blank" rel="noopener noreferrer" className="case-zoom mota-ba-img" aria-label="Open the concept roadmap at full size">
                <picture>
                  <source media="(max-width: 640px)" srcSet={afterPhone} />
                  <img src={roadmapAfter} alt="Concept roadmap: tabs for each state, Your care at a glance with counts, unplanned high-priority actions, Coming up, and what the plan is personalized on" loading="lazy" />
                </picture>
                <Pins pins={AFTER_PINS} kind="after" />
              </a>
              <figcaption>One summary first: what’s left to plan, what’s coming up, and a clear stage for every action.</figcaption>
            </figure>
          </div>

          <h3 className="case-h3">What I found, and what I changed</h3>
          <FixList rows={FINDINGS} tag="Major" />
          <p className="case-hint">Plus one more major, three medium and two smaller findings, such as key details hidden in small text and no explanation of why the plan is personal.</p>

          <h3 className="case-h3">The concept, state by state</h3>
          <p>Findings 3 and 4 share one cause: no clear stages. I designed one progression for every action, with sample data.</p>
          <div className="mota-grid">
            {STATES.map(s => (
              <figure key={s.title}>
                <a href={s.img} target="_blank" rel="noopener noreferrer" className="case-zoom mota-slide" aria-label={`Open “${s.title}” at full size`}>
                  <img src={s.img} alt={s.alt} loading="lazy" />
                </a>
                <figcaption>{s.title}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mota-note"><svg className="mota-note-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M8 7.2v3.8M8 4.8v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg><span><b>Note:</b> My design concept, with sample data. Not MOTA’s live product.</span></p>
        </section>

        <section className="case-section">
          <span className="eyebrow">03 — AI STORY GUIDE</span>
          <h2 className="case-h2">Helping people tell a clear, authentic story</h2>
          <p>
            MOTA asked me to test its new Story Guide, where an AI interview helps members write their BRCA story to share
            with others. I went through the whole flow on desktop, as a BRCA1 user and from a product perspective.
          </p>
          <h3 className="case-h3">The flow I tested</h3>
          <ol className="mota-flow">
            {FLOW.map(([t, d], i) => (
              <li key={t}>
                <span className="mota-flow-n" aria-hidden="true">{i + 1}</span>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ol>
          <p className="mota-note"><svg className="mota-note-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M8 7.2v3.8M8 4.8v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg><span><b>Note:</b> Screens aren’t shown to protect members’ privacy and the product’s confidentiality.</span></p>
          <h3 className="case-h3">What I found, and where in the flow</h3>
          <FixList rows={STORY} />
          <h3 className="case-h3">Client feedback</h3>
          <p className="mota-adopted">Most of my suggestions were adopted.</p>
          <figure className="mota-quote">
            <blockquote>{RANDI}</blockquote>
            <figcaption><b>Randi Eichenbaum</b>, Founder, MOTA</figcaption>
          </figure>
        </section>
      </main>
      <MoreWork title={project.title} />
    </div>
  );
}
