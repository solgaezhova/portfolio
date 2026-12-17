import { useEffect, useState } from 'react';
import type { Project, ProjectMedia } from '../data/types';
import type { Theme } from '../hooks/useTheme';
import './Projects.css';

const BIZ_BARS = [32, 46, 58, 70, 82, 94, 100];

/** Splits "Lead - rest" so the lead can be set in semi-bold. */
function splitLead(text: string) {
  const k = text.indexOf(' - ');
  return k > 0 ? { lead: text.slice(0, k), rest: ' - ' + text.slice(k + 3) } : { lead: '', rest: text };
}

/** Natural aspect ratios ("w/h") of a project's images, so the laptop screen fits each one exactly. */
function useImageRatios(p: Project) {
  const [ratios, setRatios] = useState<Record<string, string>>({});
  useEffect(() => {
    const srcs = new Set(p.media.flatMap(m => [m.poster || m.src, m.posterDark].filter(Boolean) as string[]));
    srcs.forEach(src => {
      const im = new Image();
      im.onload = () => setRatios(r => ({ ...r, [src]: im.naturalWidth + '/' + im.naturalHeight }));
      im.src = src;
    });
  }, [p]);
  return ratios;
}

/** Everything below the first screen of a project page, in one column like the case studies. */
export function ProjectDetail({ p, theme, challengeLabel = 'CHALLENGE', shot, setShot }: {
  p: Project;
  theme: Theme;
  challengeLabel?: string;
  shot: number;
  setShot: (i: number) => void;
}) {
  const ratios = useImageRatios(p);
  const m = p.media[Math.min(shot, p.media.length - 1)];
  const posterOf = (x: ProjectMedia) => (theme === 'dark' && x.posterDark) || x.poster;
  const poster = posterOf(m);
  let n = 0;
  const num = () => String(++n).padStart(2, '0');
  const goal = challengeLabel === 'GOAL';

  return (
    <main className="container case-body project-body">
      <section className="case-section">
        <span className="eyebrow">{num()} — {challengeLabel}</span>
        <h2 className="case-h2">{goal ? 'The goal' : 'The problem'}</h2>
        <p>{p.challenge}</p>
        {p.biz && (
          <div className="biz">
            <div className="biz-copy">
              <span className="biz-label">BUSINESS IMPACT</span>
              <p>{p.biz}</p>
            </div>
            <div className="biz-metric">
              <div className="biz-metric-head">
                <span className="biz-metric-value">{p.bizMetric}</span>
                <span className="biz-metric-unit">FASTER</span>
              </div>
              <div className="biz-bars">
                {BIZ_BARS.map((h, i) => <span key={i} className={i === BIZ_BARS.length - 1 ? 'is-peak' : ''} style={{ height: h + '%' }} />)}
              </div>
            </div>
          </div>
        )}
        {p.impact.length > 0 && (
          <div className="case-features">
            {p.impact.map(f => (
              <div key={f.title} className="case-feature">
                <span className="case-feature-title">{f.title}</span>
                <span className="case-feature-sub">{f.sub}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="case-section project-flow" id="flow">
        <span className="eyebrow">{num()} — SEE IT IN ACTION</span>
        <h2 className="case-h2">{p.media.some(x => x.video) ? 'Watch the flow' : 'Screens'}</h2>
        <div className="project-gallery">
          <div className="laptop">
            <div className="laptop-lid">
              <span className="laptop-camera" />
              <div className="laptop-screen" style={{ aspectRatio: ratios[(poster || m.src) as string] || '16/10' }}>
                {m.video ? (
                  <video key={shot} src={m.video} poster={poster} controls muted playsInline preload="none" />
                ) : (
                  <img src={m.src} alt={m.caption} />
                )}
              </div>
            </div>
            <div className="laptop-base"><span /></div>
          </div>
          <span className="project-caption">{m.caption}</span>
          <div className="project-thumbs">
            {p.media.map((x, i) => (
              <button key={i} onClick={() => setShot(i)} aria-label={x.caption} aria-pressed={i === shot} className={`project-thumb ${i === shot ? 'is-active' : ''}`}>
                <img src={posterOf(x) || x.src} alt="" />
                {x.video && <span className="project-thumb-play">▶</span>}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section">
        <span className="eyebrow">{num()} — WHAT I DID</span>
        <h2 className="case-h2">From workflow to working product</h2>
        <div className="case-list">
          {p.built.map((text, i) => {
            const { lead, rest } = splitLead(text);
            return (
              <div key={i} className="case-list-row case-built">
                <span className="case-built-n">{String(i + 1).padStart(2, '0')}</span>
                <span><b>{lead}</b>{rest}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="case-section">
        <span className="eyebrow">{num()} — KEY DESIGN DECISIONS</span>
        <h2 className="case-h2">Decisions that shaped it</h2>
        <div className="case-list">
          {p.challenges.map(c => (
            <div key={c.title} className="case-list-row">
              <b>{c.title}</b> - {c.text}
            </div>
          ))}
        </div>
      </section>

      <section className="case-section">
        <span className="eyebrow">{num()} — TECHNOLOGY AND METHODS</span>
        <div className="chips">
          {p.stack.map(t => <span key={t} className="chip">{t}</span>)}
        </div>
      </section>
    </main>
  );
}
