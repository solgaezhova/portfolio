import { useEffect } from 'react';
import roadmapBefore from '../assets/case-studies/mota/roadmap-before.webp';
import roadmapProposed from '../assets/case-studies/mota/roadmap-proposed.webp';
import { MoreWork } from '../components/MoreWork';
import { ProjectHero } from '../components/ProjectHero';
import { ThemeToggle } from '../components/ThemeToggle';
import { PROJECTS } from '../data/content';
import { useTheme } from '../hooks/useTheme';
import './CaseStudy.css';

const project = PROJECTS.find(p => p.caseStudy === '/case-studies/mota')!;

const FACTS = [
  { label: 'MY ROLE', value: 'UX Consultant. Hands-on testing, UX audit and product recommendations' },
  { label: 'CLIENT', value: 'MOTA, a care app for people with a hereditary cancer risk' },
  { label: 'SCOPE', value: 'Care roadmap (mobile) and the AI Story Guide (desktop)' },
  { label: 'OUTCOME', value: 'Most Story Guide recommendations adopted' },
];

const STATS = [
  { value: '10', label: 'findings on the care roadmap, ranked by impact' },
  { value: '5', label: 'of them major, on the screens people use most' },
  { value: '12', label: 'areas reviewed in the AI Story Guide' },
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

const STAGES = [
  ['Recommended', 'What MOTA suggests for this person'],
  ['Planned', 'Plan this action: a target date or reminder'],
  ['Scheduled', 'Mark as scheduled: date, provider and details'],
  ['Completed', 'Mark as completed: a record, with Undo'],
];

const PREP = [
  ['Everything in one place', 'What, when, who, status, notes, reminders and follow-up for each upcoming visit.'],
  ['What to ask your doctor', 'Suggested questions for the appointment, and room to add your own.'],
];

const STORY = [
  ['Story quality and AI', 'Short answers were dropped almost as written under preset headings, sometimes the wrong ones.', 'Expand brief answers into a coherent first-person story that keeps the user’s meaning, with each topic under the right heading.'],
  ['Guidance before the interview', 'Users couldn’t picture how brief answers would become a full story.', 'Show one or two example stories and explain how answers are combined.'],
  ['Previous answers', 'Skipped questions and earlier answers were hard to get back to.', 'Add “Previous topic” and a clear way to review and edit answers.'],
  ['Preview and progress', '“Review story” appeared after the first answer, with little to review.', 'Enable the preview after several answers.'],
  ['Answer layout', 'The answer field sat far below the question.', 'Move it closer and cut the empty space.'],
  ['Editing and formatting', 'It wasn’t clear what could be edited or how to get back to the original draft.', 'Make editable areas obvious, clarify Undo, and let users restore or compare the original.'],
  ['The “Polish” action', 'Small, and its effect unclear.', 'Make it visible and explain that it improves wording while keeping the meaning.'],
  ['Privacy and autosave', 'Privacy and “All changes saved” messages were easy to miss.', 'Make privacy and AI data handling prominent and confirm that drafts are saved.'],
  ['Submission', '“Submit my story” didn’t say whether it is published right away or reviewed.', 'Explain the review process, confirm receipt and say what happens next.'],
  ['Accessibility', 'Small, light-gray text on a light background.', 'Stronger contrast, plus checks of keyboard use, focus states and screen-reader labels.'],
  ['Story filters', 'Filters didn’t look interactive, and family-planning options didn’t fit every situation.', 'Label them clearly, review the categories and add “Other”.'],
  ['Stories page', 'A tall hero, and a floating button that covered content and vanished in some views.', 'A shorter hero, a button that never covers content, and “Resume my story” when a draft exists.'],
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
        lede="MOTA helps people with a hereditary cancer risk, such as a BRCA gene change, follow a personal care plan and share their story. I tested it hands-on, as a user and from a product perspective, and turned what I found into ranked recommendations."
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
            action, with a button that names exactly what the user is recording.
          </p>
          <div className="case-arch" role="img" aria-label="Care stages in order: Recommended, Planned, Scheduled, Completed. A recurring screening starts again with its next due date.">
            {STAGES.map(([t, d], i) => (
              <div key={t} style={{ display: 'contents' }}>
                {i > 0 && <span className="case-arch-arrow" aria-hidden="true">→</span>}
                <div className={`case-arch-box${t === 'Completed' ? ' case-arch-box--me' : ''}`}><b>{t}</b><span>{d}</span></div>
              </div>
            ))}
          </div>
          <p className="case-hint">For recurring screenings, Completed saves the visit and shows the next due date, so the action stays in the plan.</p>
        </section>

        <section className="case-section" id="proposed">
          <span className="eyebrow">04 — BEFORE AND PROPOSED</span>
          <h2 className="case-h2">The recommendations, together on one screen</h2>
          <div className="mota-ba">
            <figure>
              <a href={roadmapBefore} target="_blank" rel="noopener noreferrer" className="case-zoom mota-ba-img" aria-label="Open the current roadmap screenshot at full size">
                <img src={roadmapBefore} alt="MOTA’s roadmap before: High Priority cards that all look alike, each with several buttons and Mark as done" loading="lazy" />
              </a>
              <h3 className="case-fix-title">Before</h3>
              <p>Every card looks alike, with up to six actions each. “How often” is in small gray text.</p>
            </figure>
            <figure>
              <a href={roadmapProposed} target="_blank" rel="noopener noreferrer" className="case-zoom mota-ba-img" aria-label="Open the proposed roadmap sketch at full size">
                <img src={roadmapProposed} alt="Proposed roadmap: a summary of Action now, Due soon and Later, three groups, and cards with a stage, key details, one main action and Undo" loading="lazy" />
              </a>
              <h3 className="case-fix-title">Proposed</h3>
              <p>A summary, three groups, care areas with icons, key details upfront, one main action per stage, and a next due date after completion.</p>
            </figure>
          </div>
          <p className="case-hint">The proposed screen is a concept sketch I made to show the recommendations together. It isn’t MOTA’s final design.</p>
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
            I tested the desktop interview, story review and editing. My recommendations focused on helping people feel
            confident, stay in control and end up with a clear, authentic story.
          </p>
          <div className="case-story-grid">
            {STORY.map(([t, found, rec]) => (
              <div key={t} className="case-principle">
                <b>{t}</b>
                <p>{found}</p>
                <p><span className="case-finding-rec">Recommendation:</span> {rec}</p>
              </div>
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
