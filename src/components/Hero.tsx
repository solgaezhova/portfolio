import { useState, type MouseEvent } from 'react';
import { EMAIL, HERO_SHOTS } from '../data/content';
import { useInterval } from '../hooks/useInterval';
import type { Theme } from '../hooks/useTheme';
import { MoonIcon, SunIcon } from './ThemeToggle';
import './Hero.css';

export function Hero({ wide, theme, onToggleTheme }: { wide: boolean; theme: Theme; onToggleTheme: () => void }) {
  const [shot, setShot] = useState(0);
  const [tilt, setTilt] = useState<[string, string] | null>(null);

  useInterval(() => setShot(i => (i + 1) % HERO_SHOTS.length), 3800);

  // PREVIEW ONLY: ?title=1..4 switches between the job-title styles being compared.
  const variant = (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('title')) || '1';
  const title = 'Product Designer & Developer';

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
        {variant === '2' && <span className="hero-title-eyebrow">{title.toUpperCase()}</span>}
        <h1 className="hero-name">
          Olya
          <br />
          <span className="gradient-text hero-name-accent">Ezhova</span>
        </h1>
        {variant === '1' && <p className="hero-title-subtitle">{title}</p>}
        {variant === '3' && (
          <span className="hero-title-tag">
            <span className="hero-title-dot" />
            {title}
          </span>
        )}
        {variant === '4' && <p className="hero-title-plain">{title}</p>}
        <p className="hero-lede">
          Designing and building intuitive healthcare products through the intersection of engineering, UX, and AI.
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
        {/* Empty row kept from the design: with the column gap it adds space under the laptop. */}
        <div className="hero-visual-footer" />
      </div>
    </header>
  );
}
