export type StatFormat = 'plus' | 'thousandsPlus' | 'approxPercent';

export interface StatCard {
  value: number;
  format: StatFormat;
  label: string;
  backTitle: string;
  items: string[];
}

export interface ProjectMedia {
  caption: string;
  /** Still image shown in the laptop frame. */
  src?: string;
  /** Video URL; `poster` is used as its thumbnail and to size the frame. */
  video?: string;
  poster?: string;
  /** Poster to use instead in dark mode. */
  posterDark?: string;
}

export interface Project {
  title: string;
  /** One short line shown under the title in the project tabs. */
  tab?: string;
  kicker: string;
  /** Who the work was for, shown on the home project cards. */
  client?: string;
  /** Kind of work, shown on the home project cards. */
  type?: string;
  desc: string;
  role?: string;
  live?: string;
  liveLabel?: string;
  /** Short note under the live link: what the demo is and how to try it. */
  demo?: { note?: string; steps: string[] };
  github?: string;
  /** Path of a separate UX case study page. */
  caseStudy?: string;
  /** Left out of the projects list and next/previous links; its page still opens from a direct link. */
  hidden?: boolean;
  /** Path of a custom project page, used instead of the standard one. */
  page?: string;
  /** Phone-size screenshot (390 × 844) shown in the phone frame at the top of the page. */
  mobile?: string;
  /** Image for the home page card, in both light and dark mode. */
  cover?: string;
  /** One line shown on the case study button. */
  caseStudyTeaser?: string;
  challenge: string;
  stack: string[];
  impactLabel: string;
  /** When set, the summary shows a Business Impact card and Challenge/Technology move into the details. */
  biz?: string;
  bizMetric?: string;
  impact: { title: string; sub: string }[];
  built: string[];
  challenges: { title: string; text: string }[];
  media: ProjectMedia[];
}

export interface Article {
  /** Series label shown above the title, e.g. "Practical Healthcare UX Insights #1". */
  series?: string;
  title: string;
  tags: string[];
  preview: string;
  body: string[];
}

export interface Quote {
  name: string;
  initials: string;
  role: string;
  text: string;
}
