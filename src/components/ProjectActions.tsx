import { useId, useState, type MouseEvent } from 'react';
import type { Project } from '../data/types';
import { flowOf } from '../utils/projects';
import './Projects.css';

/**
 * The same block on every project and case study page: try the demo, watch the recorded flow, see the code,
 * then what the demo is and how to try it.
 */
export function ProjectActions({ p, watchHref, onWatch }: { p: Project; watchHref: string; onWatch?: () => void }) {
  const flow = flowOf(p);
  const [howOpen, setHowOpen] = useState(false);
  const howId = useId();
  // Bring the recording to the middle of the screen and start it. Images above it can still be loading and
  // push it down, so center it again once they settle.
  const watch = (e: MouseEvent) => {
    e.preventDefault();
    onWatch?.();
    setTimeout(() => {
      const target = document.querySelector(watchHref);
      const video = (target?.querySelector('video') ?? target) as HTMLVideoElement | null;
      if (!video) return;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      video.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      video.play?.().catch(() => {});
      setTimeout(() => video.scrollIntoView({ block: 'center' }), 900);
    }, 60);
  };
  if (!p.live && !flow && !p.github) return null;
  return (
    <div className="project-actions">
      <div className="project-links">
        {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="project-live">↗ {p.liveLabel}</a>}
        {flow && <a href={watchHref} onClick={watch} className="project-github">▶ Watch the flow</a>}
        {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="project-github">Code on GitHub</a>}
        {p.demo && (
          <button
            type="button"
            className="project-howto-toggle"
            aria-expanded={howOpen}
            aria-controls={howId}
            onClick={() => setHowOpen(o => !o)}
          >
            How to try it <span aria-hidden="true">{howOpen ? '▴' : '▾'}</span>
          </button>
        )}
      </div>
      {p.demo && (
        <div id={howId} className="project-demo" hidden={!howOpen}>
          <ol>{p.demo.steps.map(s => <li key={s}>{s}</li>)}</ol>
          {p.demo.note && <p className="project-demo-note">{p.demo.note}</p>}
        </div>
      )}
    </div>
  );
}
