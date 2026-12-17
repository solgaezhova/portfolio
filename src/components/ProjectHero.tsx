import type { ReactNode } from 'react';
import type { Project } from '../data/types';
import type { Theme } from '../hooks/useTheme';
import { coverOf } from '../utils/projects';
import { ProjectActions } from './ProjectActions';
import './ProjectHero.css';

/**
 * The first screen of every project and case study page: what it is, then the product itself on a laptop
 * and a phone, so a visitor sees it before scrolling. Facts and the demo links follow.
 */
export function ProjectHero({
  p,
  theme,
  eyebrow = p.kicker,
  lede = p.desc,
  facts,
  watchHref,
  onWatch,
}: {
  p: Project;
  theme: Theme;
  eyebrow?: string;
  lede?: ReactNode;
  facts: { label: string; value?: ReactNode }[];
  watchHref: string;
  onWatch?: () => void;
}) {
  const desktop = coverOf(p, theme);
  return (
    <header className="phero container">
      <div className="phero-head">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="phero-title">{p.title}</h1>
        <p className="phero-lede">{lede}</p>
      </div>

      <div className="phero-stage">
        <figure className="phero-laptop">
          <div className="phero-laptop-lid">
            <div className="phero-laptop-screen">
              <img src={desktop} alt={`${p.title} on a desktop screen`} />
            </div>
          </div>
          <div className="phero-laptop-base" />
        </figure>
        {p.mobile && (
          <figure className="phero-phone">
            <div className="phero-phone-screen">
              <img src={p.mobile} alt={`${p.title} on a phone`} />
            </div>
          </figure>
        )}
      </div>

      <dl className="case-facts phero-facts">
        {facts.filter(f => f.value).map(f => (
          <div key={f.label}>
            <dt className="label">{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
      <ProjectActions p={p} watchHref={watchHref} onWatch={onWatch} />
    </header>
  );
}
