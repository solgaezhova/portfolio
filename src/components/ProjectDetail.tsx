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

/** Everything about one project: gallery, summary and details, all shown at once. */
export function ProjectDetail({ p, theme, challengeLabel = 'CHALLENGE' }: { p: Project; theme: Theme; challengeLabel?: string }) {
  const [shot, setShot] = useState(0);
  const ratios = useImageRatios(p);
  const m = p.media[Math.min(shot, p.media.length - 1)];
  const posterOf = (x: ProjectMedia) => (theme === 'dark' && x.posterDark) || x.poster;
  const poster = posterOf(m);
  const stackChips = (
    <div className="chips">
      {p.stack.map(t => <span key={t} className="chip">{t}</span>)}
    </div>
  );

  return (
    <>
      <div className="project">
        <div className="project-media">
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

        <div className="project-summary">
          <span className="project-kicker">{p.kicker}</span>
          <h1 className="project-title">{p.title}</h1>
          <p className="project-desc">{p.desc}</p>
          {p.role && (
            <div className="project-role">
              <span className="label">MY ROLE</span>
              <span className="project-role-name">{p.role}</span>
            </div>
          )}
          {(p.live || p.github) && (
            <div className="project-links">
              {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="project-live">↗ {p.liveLabel}</a>}
              {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-github">GitHub</a>}
            </div>
          )}
          {p.demo && (
            <div className="project-demo">
              <p>{p.demo.note}</p>
              <span className="label">HOW TO TRY IT</span>
              <ol>{p.demo.steps.map(s => <li key={s}>{s}</li>)}</ol>
            </div>
          )}
          <div className="project-challenge">
            <span className="label"><b>{challengeLabel}</b></span>
            <p>{p.challenge}</p>
          </div>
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
          <div className="case-col case-tech">
            <span className="label"><b>TECHNOLOGY AND METHODS</b></span>
            {stackChips}
          </div>
        </div>
      </div>

      <div className="case-details">
        <span className="label">{p.impactLabel}</span>
        <div className="case-features">
          {p.impact.map(f => (
            <div key={f.title} className="case-feature">
              <span className="case-feature-title">{f.title}</span>
              <span className="case-feature-sub">{f.sub}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="case-grid case-lists">
        <div className="case-list">
          <h2 className="label case-list-label">WHAT I DID</h2>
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
        <div className="case-list">
          <h2 className="label case-list-label">KEY DESIGN DECISIONS</h2>
          {p.challenges.map(c => (
            <div key={c.title} className="case-list-row">
              <b>{c.title}</b> - {c.text}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
