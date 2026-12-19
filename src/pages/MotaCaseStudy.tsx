import { useEffect } from 'react';
import roadmapBefore from '../assets/case-studies/mota/roadmap-before.webp';
import roadmapAfter from '../assets/case-studies/mota/roadmap-after.webp';
import afterPhone from '../assets/mobile/mota.webp';
import statesImg from '../assets/case-studies/mota/states.webp';
import stateRecommended from '../assets/case-studies/mota/state-recommended.webp';
import statePlanned from '../assets/case-studies/mota/state-planned.webp';
import stateScheduled from '../assets/case-studies/mota/state-scheduled.webp';
import stateCompleted from '../assets/case-studies/mota/state-completed.webp';
import storyStories from '../assets/case-studies/mota/story-stories-page.webp';
import storyAi from '../assets/case-studies/mota/story-ai-disclosure.webp';
import storyInterview from '../assets/case-studies/mota/story-interview.webp';
import storyDraft from '../assets/case-studies/mota/story-draft.webp';
import storyPolished from '../assets/case-studies/mota/story-polished.webp';
import { MoreWork } from '../components/MoreWork';
import { ProjectHero } from '../components/ProjectHero';
import { ThemeToggle } from '../components/ThemeToggle';
import { PROJECTS } from '../data/content';
import { useTheme } from '../hooks/useTheme';
import './CaseStudy.css';

const project = PROJECTS.find(p => p.caseStudy === '/case-studies/mota')!;

const FACTS = [
  { label: 'MY ROLE', value: 'UX Consultant. Hands-on testing, UX audit, product recommendations and a design concept' },
  { label: 'CLIENT', value: 'MOTA, a care app for people with a hereditary cancer risk' },
  { label: 'SCOPE', value: 'Care roadmap and the AI Story Guide, both on desktop' },
  { label: 'OUTCOME', value: 'Most Story Guide recommendations adopted' },
];

const STATS = [
  { value: '10', label: 'findings on the care roadmap, ranked by impact' },
  { value: '5', label: 'of them major, on the screens people use most' },
  { value: '6', label: 'groups of recommendations for the AI Story Guide' },
  { value: 'Most', label: 'Story Guide recommendations adopted by MOTA' },
];

type Finding = { n: string; title: string; noticed: string; rec: string };
const SEVERITIES: { level: string; tone: 'high' | 'medium' | 'low'; meaning: string; findings: Finding[] }[] = [
  {
    level: 'Major',
    tone: 'high',
    meaning: 'Biggest impact on the roadmap experience',
    findings: [
      { n: '01', title: 'The roadmap needs a clearer hierarchy', noticed: 'Priority sections exist, but every card looks the same, so users scan the whole list to see what needs attention.', rec: 'A summary at the top, actions grouped by care area, and clear timing: Action now, Due soon, Due later.' },
      { n: '02', title: 'Different types of actions are mixed together', noticed: 'Screenings, decisions to think about and support resources sit in one list, though each asks for something different.', rec: 'Three groups: Screening & Care, Decisions to Explore, and Family & Support.' },
      { n: '03', title: 'Planned and scheduled look the same', noticed: '“Schedule This Action” suggests MOTA books the appointment. Users can’t tell if they are planning or recording a real one.', rec: 'Separate actions for each: Plan this action, Mark as scheduled, Mark as completed.' },
      { n: '04', title: '“Mark as done” is unclear and can’t be undone', noticed: 'It isn’t clear whether done means scheduled or completed, and a mistake can’t be reversed.', rec: '“Mark as completed”, with Undo.' },
      { n: '05', title: 'Recurring screenings disappear when completed', noticed: 'An annual screening moves to Completed at the bottom and drops out of the active plan.', rec: 'Record the visit and show the next due date, so ongoing care stays visible.' },
    ],
  },
  {
    level: 'Medium',
    tone: 'medium',
    meaning: 'Make the roadmap clearer and easier to manage',
    findings: [
      { n: '06', title: 'Key care details are hard to find', noticed: '“How often” is in very small text, and the practical details sit below the explanation.', rec: 'What, when, how often and which specialist, upfront on every card. “Read more” only for background.' },
      { n: '07', title: 'Too many competing actions on a card', noticed: 'Up to six controls per card: Read more, Get started, View other specialists, Add to schedule, Remind me, Mark as done.', rec: 'One primary action that changes with the stage, with the rest as secondary links.' },
      { n: '08', title: 'Completed care keeps no record', noticed: 'Completing an action just crosses it out.', rec: 'Capture the date, specialist, notes or results, and any follow-up.' },
    ],
  },
  {
    level: 'Additional',
    tone: 'low',
    meaning: 'Details that affect trust and scanning',
    findings: [
      { n: '09', title: 'It doesn’t show why the plan is personal', noticed: 'The plan cites clinical guidance but not how age, BRCA status, surgeries or family history shape it.', rec: 'A short “Your plan is personalized based on…” line with the key profile details.' },
      { n: '10', title: 'Text alone makes the list hard to scan', noticed: 'Care areas and actions are told apart only by text.', rec: 'Simple, consistent icons beside care-area labels and key actions, supporting the text.' },
    ],
  },
];

const CONCEPT = [
  { img: stateRecommended, title: 'Recommended: the plan at a glance', text: 'Counts per state, the high-priority actions not yet planned, what’s coming up, and what the plan is personalized on.', alt: 'Roadmap overview: counts for each state, a warning about two unplanned high-priority actions, upcoming actions and the profile the plan is based on' },
  { img: statePlanned, title: 'Planned: intent, not an appointment', text: 'A target date and reminder, clearly labeled “not booked yet”, with questions to prepare before booking.', alt: 'A planned annual breast MRI with a target date, not booked yet, and suggested questions to ask the doctor' },
  { img: stateScheduled, title: 'Scheduled: prepare for the visit', text: 'What, when, who and where at a glance, with reminders, contacts, how to prepare and questions to ask.', alt: 'A scheduled genetic counseling visit with date, provider, video location, reminder and questions to ask' },
  { img: stateCompleted, title: 'Completed: a record, not a strike-through', text: 'Date, provider, result and follow-up are saved, recurring screenings show their next due date, and any completion can be edited or undone.', alt: 'Completed actions saved as records with date, provider and result, recurring ones with a next due date' },
];

const PREP = [
  ['Everything in one place', 'What, when, who, status, notes, reminders and follow-up for each upcoming visit.'],
  ['What to ask your doctor', 'Suggested questions for the appointment, and room to add your own.'],
];

const CONCERNS = [
  ['Story quality', 'The first draft reads like answers pasted under preset headings, not a story. “Polish” improves the wording but not the flow.'],
  ['User control', 'After “Next topic” there is no way back to earlier questions, so people can skip ahead by accident or miss context.'],
  ['Privacy and drafts', 'It isn’t clear how draft answers are processed or stored, or whether an unfinished story is still there after leaving.'],
  ['Accessibility', 'Low-contrast supporting text and placeholders, and a progress indicator that is easy to miss.'],
];

const SHOTS = [
  { img: storyStories, wide: true, title: 'Stories page and the way in', text: 'A tall hero, filters that don’t look interactive, and a floating “Tell my story” button that covers story content.', alt: 'MOTA Stories page with the hero, filter controls and floating Tell my story button marked. Story photos are blurred.' },
  { img: storyAi, title: 'Choosing how to tell it', text: 'The note about sharing answers with an AI provider sits below both options, not next to “Be interviewed”.', alt: 'Story Guide choice between Be interviewed and Write it myself, with the AI provider note marked at the bottom' },
  { img: storyInterview, title: 'The interview', text: 'No way back to a previous question, and a progress bar that is too subtle.', alt: 'Interview screen, Topic 2 of 10, with the thin progress bar and the Next topic and Review story buttons marked. Answers are blurred.' },
  { img: storyDraft, title: 'The first draft', text: 'Short answers appear almost as written under preset headings, so the story reads as separate answers.', alt: 'Generated story draft with a heading above each short answer. The story text is blurred.' },
  { img: storyPolished, title: 'After “Polish”', text: 'The sentences read better, but the story still doesn’t flow.', alt: 'The same story after Polish, with the same heading structure. The story text is blurred.' },
];

const STORY_RECS = [
  ['Set people up to write a good story', 'Show an example story first, explain that answers become a first-person story rather than a transcript, and encourage context over one-line answers.'],
  ['Make the interview flexible', 'Let people go back to any question, change answers and keep them all, with optional follow-ups about surgeries, screening and decisions.'],
  ['Make the AI write a story, not just fix sentences', 'Make “Polish” easy to find, explain what it does, and have the AI connect answers with natural transitions.'],
  ['Clarify privacy and let people resume', 'Put the AI-provider note next to “Be interviewed”, explain how drafts are handled and saved, and add “Resume my story” when a draft exists.'],
  ['Keep the way in open', 'Keep “Tell my story” on featured and filtered views without covering content, and say clearly whether submitting saves privately or publishes.'],
  ['Improve accessibility', 'Raise text and placeholder contrast to WCAG levels, make progress more visible, and check keyboard, focus and screen-reader support.'],
];

const Dot = () => <span className="case-dot" />;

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
        eyebrow="MOTA · CONSULTANCY · UX AUDIT · CASE STUDY"
        lede="MOTA helps people with a hereditary cancer risk, such as a BRCA gene change, follow a personal care plan and share their story. I tested it hands-on, as a user and from a product perspective, then turned what I found into ranked recommendations and a design concept."
        facts={FACTS}
        watchHref="#proposed"
      />

      <main className="container case-body">
        <section className="case-section">
          <span className="eyebrow">01 — THE CONTEXT</span>
          <h2 className="case-h2">Useful guidance that read like a long checklist</h2>
          <p>
            The care roadmap is the heart of MOTA: screenings, decisions and support, based on the person’s situation. I
            reviewed it on my own initiative. It already held very useful guidance, but it felt more like a long checklist
            than a clear care plan.
          </p>
          <p>
            The biggest opportunity was to help people see what to do next, what can wait, and where they are in their care
            journey. MOTA found the review very useful, then asked me to evaluate its AI Story Guide too.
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
          <span className="eyebrow">02 — ROADMAP FINDINGS</span>
          <h2 className="case-h2">Ten findings, ranked by impact</h2>
          <p>Each finding pairs what I noticed with a recommendation, starting with the ones that change the experience most.</p>
          <div className="case-severities">
            {SEVERITIES.map(s => (
              <div key={s.level} className={`case-severity case-severity--${s.tone}`}>
                <div className="case-severity-head">
                  <h3 className="case-severity-badge">{s.level}</h3>
                  <span className="case-severity-count">{s.findings.length} findings</span>
                  <span className="case-severity-meaning">{s.meaning}</span>
                </div>
                <div className="case-findings">
                  {s.findings.map(f => (
                    <div key={f.n} className="case-finding">
                      <span className={`case-ref case-ref--${s.tone}`}>{f.n}</span>
                      <div className="case-finding-body">
                        <b>{f.title}</b>
                        <p>{f.noticed}</p>
                        <p><span className="case-finding-rec">Recommendation:</span> {f.rec}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">03 — CARE STAGES</span>
          <h2 className="case-h2">Every action says what it records</h2>
          <p>
            Findings 03, 04 and 05 share one cause: the roadmap had no clear stages. I proposed one progression for every
            action, with a button that names exactly what the user is recording, then designed how each state looks.
          </p>
          <a href={statesImg} target="_blank" rel="noopener noreferrer" className="case-zoom mota-slide" aria-label="Open the four care states at full size">
            <img src={statesImg} alt="Four states: Recommended, then Plan this action; Planned, then Mark as scheduled; Scheduled, then Mark as completed; Completed, with a next due date if recurring. Every step can be edited or undone." loading="lazy" />
          </a>
        </section>

        <section className="case-section" id="proposed">
          <span className="eyebrow">04 — THE CONCEPT, STATE BY STATE</span>
          <h2 className="case-h2">From a list of cards to a care plan</h2>
          <p>
            Today every action is a card with the same look and up to six buttons. I designed a desktop concept for each
            state, with sample data, to show how the recommendations work together.
          </p>
          <div className="mota-pair">
            <figure>
              <span className="mota-pair-label">Before</span>
              <a href={roadmapBefore} target="_blank" rel="noopener noreferrer" className="case-zoom mota-ba-img" aria-label="Open the current roadmap screenshot at full size">
                <img src={roadmapBefore} alt="MOTA’s roadmap before: High Priority cards that all look alike, each with several buttons and Mark as done" loading="lazy" />
              </a>
              <figcaption>Part of the desktop roadmap: a long list of cards that all look alike, with up to six actions each.</figcaption>
            </figure>
            <figure>
              <span className="mota-pair-label mota-pair-label--after">After · my concept</span>
              <a href={roadmapAfter} target="_blank" rel="noopener noreferrer" className="case-zoom mota-ba-img" aria-label="Open the concept roadmap at full size">
                <picture>
                  <source media="(max-width: 640px)" srcSet={afterPhone} />
                  <img src={roadmapAfter} alt="Concept roadmap: tabs for each state, Your care at a glance with counts, a warning about unplanned high-priority actions, Coming up, and what the plan is personalized on" loading="lazy" />
                </picture>
              </a>
              <figcaption>The plan at a glance: counts per state, what isn’t planned yet, what’s coming up, and why the plan fits this person.</figcaption>
            </figure>
          </div>
          <h3 className="case-h3">Each state, in detail</h3>
          <div className="mota-states">
            {CONCEPT.map(c => (
              <figure key={c.title}>
                <a href={c.img} target="_blank" rel="noopener noreferrer" className="case-zoom mota-slide" aria-label={`Open “${c.title}” at full size`}>
                  <img src={c.img} alt={c.alt} loading="lazy" />
                </a>
                <figcaption><b>{c.title}.</b> {c.text}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">05 — PRODUCT OPPORTUNITY</span>
          <h2 className="case-h2">Help people prepare, not just remember</h2>
          <p>
            Once someone decides to act, a reminder isn’t enough. I recommended turning “My Scheduled Actions” into a space
            to prepare for each appointment and follow up afterward.
          </p>
          <div className="case-principles">
            {PREP.map(([t, d]) => (
              <div key={t} className="case-principle">
                <b>{t}</b>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">06 — AI STORY GUIDE</span>
          <h2 className="case-h2">MOTA asked me to review the Story Guide</h2>
          <p>
            The Story Guide interviews people about their experience, and AI turns their answers into a story they can share.
            I chose “Be interviewed” on desktop, answered the guided questions, reviewed the generated story and used “Polish”. My recommendations focused on helping people feel
            confident, stay in control and end up with a clear, authentic story.
          </p>
          <h3 className="case-h3">Key concerns</h3>
          <div className="case-story-grid">
            {CONCERNS.map(([t, d]) => (
              <div key={t} className="case-principle"><b>{t}</b><p>{d}</p></div>
            ))}
          </div>
          <h3 className="case-h3">What I saw in testing</h3>
          <div className="mota-shots">
            {SHOTS.map(sh => (
              <figure key={sh.title} className={sh.wide ? 'mota-shot--wide' : undefined}>
                <a href={sh.img} target="_blank" rel="noopener noreferrer" className="case-zoom mota-ba-img" aria-label={`Open “${sh.title}” at full size`}>
                  <img src={sh.img} alt={sh.alt} loading="lazy" />
                </a>
                <figcaption><b>{sh.title}.</b> {sh.text}</figcaption>
              </figure>
            ))}
          </div>
          <p className="case-hint">Story text, photos and names are blurred for privacy. The red labels are from my review.</p>
          <h3 className="case-h3">Recommendations</h3>
          <div className="case-story-grid">
            {STORY_RECS.map(([t, d], i) => (
              <div key={t} className="case-principle"><b>{String(i + 1).padStart(2, '0')} · {t}</b><p>{d}</p></div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <span className="eyebrow">07 — OUTCOME</span>
          <h2 className="case-h2">Most recommendations were adopted</h2>
          <ul className="case-changes">
            <li><Dot /><span><b>Story Guide.</b> MOTA adopted most of my recommendations.</span></li>
            <li><Dot /><span><b>Care roadmap.</b> A review I started myself, which MOTA found very useful and which led to the Story Guide request.</span></li>
          </ul>
        </section>
      </main>
      <MoreWork title={project.title} />
    </div>
  );
}
