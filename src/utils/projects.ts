import { PROJECTS } from '../data/content';
import type { Project } from '../data/types';
import type { Theme } from '../hooks/useTheme';

/** URL-safe name of a project, used for its page address. */
export const slugOf = (p: Project) =>
  p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Where a project's card leads: its case study, or its own project page. */
export const pageOf = (p: Project) => p.caseStudy ?? p.page ?? `/projects/${slugOf(p)}`;

export const projectBySlug = (slug: string) => PROJECTS.find(p => slugOf(p) === slug);

/** The still that stands for a project on cards: its chosen cover, else its first image. */
export const coverOf = (p: Project, theme: Theme = 'light') => {
  if (p.cover) return p.cover;
  const m = p.media[0];
  return (theme === 'dark' && m.posterDark) || m.poster || m.src || p.media.find(x => x.src)?.src;
};

/** The recorded flow of a project, if it has one. */
export const flowOf = (p: Project) => p.media.find(m => m.video)?.video;
