import { PROJECTS } from '../data/content';
import type { Project } from '../data/types';

/** URL-safe name of a project, used for its page address. */
export const slugOf = (p: Project) =>
  p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Where a project's card leads: its case study, or its own project page. */
export const pageOf = (p: Project) => p.caseStudy ?? `/projects/${slugOf(p)}`;

export const projectBySlug = (slug: string) => PROJECTS.find(p => slugOf(p) === slug);
