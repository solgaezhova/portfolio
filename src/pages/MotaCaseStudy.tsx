import { useEffect } from 'react';
import roadmapBefore from '../assets/case-studies/mota/roadmap-before.webp';
import roadmapAfter from '../assets/case-studies/mota/roadmap-after.webp';
import afterPhone from '../assets/mobile/mota.webp';
import statesImg from '../assets/case-studies/mota/states.webp';
import statePlanned from '../assets/case-studies/mota/state-planned.webp';
import stateScheduled from '../assets/case-studies/mota/state-scheduled.webp';
import stateCompleted from '../assets/case-studies/mota/state-completed.webp';
import storyStories from '../assets/case-studies/mota/story-stories-page.webp';
import storyInterview from '../assets/case-studies/mota/story-interview.webp';
import { MoreWork } from '../components/MoreWork';
import { ProjectHero } from '../components/ProjectHero';
import { ThemeToggle } from '../components/ThemeToggle';
import { PROJECTS } from '../data/content';
import { useTheme } from '../hooks/useTheme';
import './CaseStudy.css';

const project = PROJECTS.find(p => p.caseStudy === '/case-studies/mota')!;

/** Randi's words, from the testimonials, without the bold markers. */
const RANDI = '“Olya did a tremendous job helping refine a key community-building feature for us on MOTA. She took a thoughtful, thorough approach that was both user-centric and helped push our business objectives forward. Her work was not only tremendously helpful in getting us to focus our efforts but also yielded the right outcomes in our funnel.”';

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

const STORY = [
  ['Draft reads as separate answers', 'Short answers land under preset headings, and “Polish” fixes wording but not flow.', 'Show an example first, and have the AI connect answers into a first-person story.'],
  ['Going back to earlier answers', 'After “Next topic”, earlier answers can’t be revisited.', 'Let people return to any question and change answers.'],
  ['Privacy messaging could be more visible', 'The AI-provider note is easy to miss, and saving drafts isn’t confirmed.', 'Put the note next to “Be interviewed”, confirm saving, add “Resume my story”.'],
  ['Readability and contrast', 'Very light filter labels and supporting text, a subtle progress bar, and a floating button over content.', 'WCAG contrast, visible progress, and a button that never covers content.'],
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
    {rows.map(([t, problem, fix], i) => (
      <li key={t} className="mota-fix">
        <div className="mota-fix-head">
          <span className="mota-fix-n" aria-hidden="true">{i + 1}</span>
          <h4 className="mota-fix-title">{t}</h4>
          {tag && <span className="mota-fix-tag">{tag}</span>}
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
        lede="MOTA is a digital companion for women navigating hereditary cancer risk, such as a BRCA gene change. I tested it hands-on, as a user and from a product perspective, then turned what I found into ranked recommendations and a design concept. The screens below are my design concept, with sample data."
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
            MOTA asked me to test its new Story Guide, where AI turns interview answers into a story to share. I chose “Be
            interviewed” on desktop, reviewed the draft and used “Polish”.
          </p>
          <div className="mota-shots">
            <figure>
              <Zoom src={storyStories} label="the Stories page" alt="Top of the MOTA Stories page, with the tall hero and the filter controls marked" />
              <figcaption><b>Stories page.</b> A tall hero, and filters with very light labels that don’t look interactive.</figcaption>
            </figure>
            <figure>
              <Zoom src={storyInterview} label="the interview" alt="Interview screen, Topic 2 of 10, with the thin progress bar and the Next topic and Review story buttons marked. Answers are blurred." />
              <figcaption><b>Interview.</b> No way back to a question, and a progress bar that’s easy to miss.</figcaption>
            </figure>
          </div>
          <p className="mota-note"><svg className="mota-note-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M8 7.2v3.8M8 4.8v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg><span><b>Note:</b> Answers are blurred for privacy. The red labels are from my review.</span></p>
          <h3 className="case-h3">What I found and recommended</h3>
          <FixList rows={STORY} />
          <h3 className="case-h3">Client feedback</h3>
          <p className="mota-adopted"><b>Most of my suggestions were adopted.</b></p>
          <figure className="mota-quote">
            <blockquote>{RANDI}</blockquote>
            <figcaption><b>Randi Eichenbaum</b>, MOTA</figcaption>
          </figure>
        </section>
      </main>
      <MoreWork title={project.title} />
    </div>
  );
}
