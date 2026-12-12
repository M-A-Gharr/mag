// Shape of a case study page. Pure data, no imports: the build plugin in vite.config.ts reads
// these files directly to write each page's HTML, meta tags and structured data.

export type CaseStudyLang = 'en' | 'fr' | 'ar';

export type CaseStudySection = {
  heading: string;
  /** Conceptual integration boundaries; no invented direct POS connection. */
  architecture?: { nodes: string[]; shared: string; module: string; central: string; pos: string; scan: string };
  contributions?: { headers: [string, string]; rows: [string, string][] };
  paragraphs?: string[];
  list?: string[];
  /** Numbered steps, each with its own heading (used for "What I did"). */
  steps?: { heading: string; paragraphs: string[] }[];
};

export type CaseStudyText = {
  /** Page title (h1). */
  title: string;
  /** <title> tag, about 60 characters at most. */
  metaTitle: string;
  /** Meta description, about 155 characters at most. */
  metaDescription: string;
  sector: string;
  lead: string;
  resultHeading?: string;
  status?: string;
  /** Three short deliverables for the first reading level. */
  highlights?: string[];
  /** Confirmed end-to-end responsibility, including production deployment. */
  delivery?: string;
  /** Context for the existing anonymised presentation, when applicable. */
  mediaCaption?: string;
  /** Alt text of the case study's image, when it has one. */
  imageAlt?: string;
  secondaryVideoTitle?: string;
  brief: { mission: string; result: string };
  technical?: {
    heading: string;
    groups: { heading: string; text: string }[];
  };
  sections: CaseStudySection[];
  result: string;
};

/** Optional video walkthrough, loaded on demand and declared to search engines. */
export type CaseStudyVideo = {
  /** Path under public/, e.g. /videos/projects/x.mp4 */
  src: string;
  poster: string;
  width: number;
  height: number;
  /** Length in seconds. */
  duration: number;
  /** ISO date the video was first published. */
  uploadDate: string;
};

export type CaseStudy = {
  slug: string;
  /** Matching card in the projects section (its technologies are shown on the page). */
  projectId: number;
  professionalRole?: string;
  /** ISO date for the structured data. The modification date comes from git (build/lastModified.ts). */
  published: string;
  /** Explicitly related work, before general service recommendations. */
  relatedSlugs?: string[];
  /** Built but not released yet: shown with a "Coming soon" badge. */
  comingSoon?: boolean;
  video?: CaseStudyVideo;
  /** Screenshot shown at the top of the page while there is no video. */
  image?: { src: string; srcSet?: string; width: number; height: number };
  secondaryVideo?: CaseStudyVideo;
  text: Record<CaseStudyLang, CaseStudyText>;
};
