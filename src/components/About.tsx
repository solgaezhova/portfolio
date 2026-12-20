import { useEffect, useRef, useState, type CSSProperties } from 'react';
import olya from '../assets/olya.jpeg';
import { ENJOY, STEPS, STEP_NOTES } from '../data/content';
import './About.css';

const HIGHLIGHTS = [
  {
    icon: '★', label: 'RECOGNITION', iconBg: 'oklch(0.95 0.06 85)', color: 'oklch(0.5 0.1 70)',
    body: <>Recognized with <b>HCA Healthcare's Service Excellence Award (2025)</b> for delivering high-quality, customer-focused solutions.</>,
  },
  {
    icon: '◆', label: 'MEMBERSHIP', iconBg: 'oklch(0.95 0.03 255)', color: 'oklch(0.52 0.19 258)',
    body: <>Member of the <b>Interaction Design Foundation</b> - continuously expanding expertise in UX, design systems, and AI for designers.</>,
  },
  {
    icon: '✦', label: 'FUN FACT', iconBg: 'oklch(0.95 0.035 190)', color: 'oklch(0.42 0.08 195)',
    body: <>Before software, I worked in law. That experience taught me to question assumptions, and notice edge cases others might miss.</>,
  },
];

export function About(_props: { wide?: boolean }) {
  // Plays the How I work animation once it scrolls into view.
  const processRef = useRef<HTMLDivElement>(null);
  const [processIn, setProcessIn] = useState(false);
  useEffect(() => {
    const el = processRef.current;
    if (!el || !('IntersectionObserver' in window)) { setProcessIn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setProcessIn(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="about" className="about">
      <div className="container about-inner">
        <div className="about-grid">
          <div className="about-intro">
            <div className="about-portrait-row">
              <div className="about-portrait">
                <div className="about-portrait-frame" />
                <img src={olya} alt="Olya Ezhova" />
              </div>
              <div className="about-greeting">
                <span className="eyebrow">01 — ABOUT</span>
                <span>Hi, I'm Olya</span>
              </div>
            </div>
            <h2 className="about-title">
              Designing products.
              <br />
              <span className="gradient-text about-title-accent">Building the technology.</span>
            </h2>
            <p className="about-p">
              I'm a Product Designer &amp; UX Engineer with <b>5+ years</b> of experience designing and building healthcare and SaaS applications.
            </p>
            <p className="about-p">
              My strength is <b>end-to-end ownership</b> - understanding the problem, designing the experience, building the
              interface, and delivering a production-ready solution.
            </p>
          </div>
          <div className="about-enjoy">
            <span className="about-enjoy-label">WHAT I ENJOY BUILDING</span>
            <ul className="about-enjoy-list">
              {ENJOY.map((label) => (
                <li key={label} className="about-enjoy-item">{label}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* How I work: a static end-to-end process, not controls. */}
        <div ref={processRef} className={`about-process ${processIn ? 'is-in' : ''}`}>
          <span className="about-process-label">How I work · end to end</span>
          <ol className="about-process-list">
            <span className="about-process-pulse" aria-hidden="true" />
            {STEPS.map((label, i) => (
              <li key={label} className="about-process-step" style={{ '--i': i } as CSSProperties}>
                <span className="about-process-dot" aria-hidden="true">0{i + 1}</span>
                <span className="about-process-name">{label}</span>
                <span className="about-process-note">{STEP_NOTES[i]}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="about-highlights">
          {HIGHLIGHTS.map(h => (
            <div key={h.label} className="about-card" style={{ '--accent': h.color } as CSSProperties}>
              <span className="about-card-icon" style={{ background: h.iconBg, color: h.color }}>{h.icon}</span>
              <span className="about-card-label" style={{ color: h.color }}>{h.label}</span>
              <p>{h.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section className="philosophy">
      <span className="eyebrow">PERSONAL PHILOSOPHY</span>
      <p className="philosophy-quote">
        Great design engineers don't just build interfaces.{' '}
        <span className="gradient-text">They understand the people, processes, and workflows behind them.</span>
      </p>
    </section>
  );
}
