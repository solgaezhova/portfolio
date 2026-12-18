import { useState, type MouseEvent } from 'react';
import olya from '../assets/olya.jpeg';
import { EMAIL, HERO_SHOTS } from '../data/content';
import { useInterval } from '../hooks/useInterval';
import type { Theme } from '../hooks/useTheme';
import { MoonIcon, SunIcon } from './ThemeToggle';
import './Hero.css';

export function Hero({ wide, theme, onToggleTheme }: { wide: boolean; theme: Theme; onToggleTheme: () => void }) {
  const [shot, setShot] = useState(0);
  const [tilt, setTilt] = useState<[string, string] | null>(null);

  useInterval(() => setShot(i => (i + 1) % HERO_SHOTS.length), 3800);


  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt([(x * 8).toFixed(2), (-y * 6).toFixed(2)]);
  };

  return (
    <header id="top" className="hero">
      <div className="hero-glow" />
      <div className="hero-copy">
        <div className="hero-hello">
          <img src={olya} alt="Olya Ezhova" width={64} height={64} />
          <p>
            <span className="hero-hello-hi">Hi, I'm Olya</span>
            <span className="hero-hello-sub">5+ years designing and building healthcare and SaaS apps</span>
          </p>
        </div>
        <span className="hero-title">PRODUCT DESIGNER &amp; UX ENGINEER</span>
        <h1 className="hero-name">
          Olya
          <br />
          <span className="gradient-text hero-name-accent">Ezhova</span>
        </h1>
        <p className="hero-lede">
          I design and build healthcare software used by 5,000+ people a day across 330+ clinics, from research to production code.
        </p>
        <div className="hero-ctas">
          <a href="#projects" className="hero-cta-primary">View my work →</a>
          <a href={`mailto:${EMAIL}`} className="hero-cta-secondary">{EMAIL}</a>
          <button
            onClick={onToggleTheme}
            className="hero-cta-secondary hero-theme-btn"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>

      <div className="hero-visual" onMouseMove={onMove} onMouseLeave={() => setTilt(null)}>
        <div className="hero-visual-glow" />
        <div
          className="hero-laptop"
          style={{ transform: tilt && wide ? `rotateX(${tilt[1]}deg) rotateY(${tilt[0]}deg)` : 'none' }}
        >
          <div className="hero-laptop-shadow" />
          <div className="hero-laptop-lid">
            <span className="hero-laptop-camera" />
            <div className="hero-laptop-screen">
              {HERO_SHOTS.map((s, i) => (
                <img key={s.src} src={s.src} alt={s.label} style={{ opacity: i === shot ? 1 : 0 }} />
              ))}
              <div className="hero-laptop-glare" />
            </div>
          </div>
          <div className="hero-laptop-base">
            <span />
          </div>
        </div>
        <p className="hero-visual-caption" aria-live="off">
          <span className="hero-visual-caption-n">{HERO_SHOTS[shot].n}</span>
          {HERO_SHOTS[shot].project}
          <span className="hero-visual-dots" aria-hidden="true">
            {HERO_SHOTS.map((s, i) => <span key={s.src} className={i === shot ? 'is-on' : ''} />)}
          </span>
        </p>
      </div>
    </header>
  );
}
