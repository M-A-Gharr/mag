// Case study pages known to the app: their slug, the project card they belong to, and how to
// load their text. Kept light so the home page can link to them without loading the texts.
import type { CaseStudy, CaseStudyLang } from './types';

export type { CaseStudy, CaseStudyLang } from './types';

/** Same order as the case studies on the home page. */
export const CASE_STUDY_PAGES: { slug: string; projectId: number; load: () => Promise<{ default: CaseStudy }> }[] = [
  { slug: 'ai-fashion-visuals-studio', projectId: 11, load: () => import('./ai-fashion-visuals-studio') },
  { slug: 'prestashop-redesign-multilingual-seo', projectId: 8, load: () => import('./prestashop-redesign-multilingual-seo') },
  { slug: 'prestashop-mobile-app', projectId: 19, load: () => import('./prestashop-mobile-app') },
  { slug: 'b2b-lead-intelligence-platform', projectId: 6, load: () => import('./b2b-lead-intelligence-platform') },
  { slug: 'export-showcase-site-b2b-crm', projectId: 12, load: () => import('./export-showcase-site-b2b-crm') },
  { slug: 'industrial-multilingual-showcase', projectId: 14, load: () => import('./industrial-multilingual-showcase') },
  { slug: 'migration-woocommerce-prestashop-9', projectId: 13, load: () => import('./migration-woocommerce-prestashop-9') },
  { slug: 'bakery-management-saas', projectId: 2, load: () => import('./bakery-management-saas') },
  { slug: 'vr-property-showroom-crm', projectId: 10, load: () => import('./vr-property-showroom-crm') },
  { slug: 'configurable-invoice-ocr', projectId: 16, load: () => import('./configurable-invoice-ocr') },
  { slug: 'medical-practice-management-mvp', projectId: 17, load: () => import('./medical-practice-management-mvp') },
  { slug: 'banking-agency-java-jee', projectId: 18, load: () => import('./banking-agency-java-jee') },
  { slug: 'visualforce-ai-documentation', projectId: 1, load: () => import('./visualforce-ai-documentation') },
  { slug: 'claude-team-training', projectId: 7, load: () => import('./claude-team-training') },
  { slug: 'shopify-home-comfort-store', projectId: 9, load: () => import('./shopify-home-comfort-store') },
  { slug: 'ai-linkedin-content-planner', projectId: 15, load: () => import('./ai-linkedin-content-planner') },
];

/** The other case studies to suggest at the end of one: the next two, in home-page order. */
export const relatedCaseStudies = (slug: string, count = 2) => {
  const i = CASE_STUDY_PAGES.findIndex((p) => p.slug === slug);
  return Array.from({ length: Math.min(count, CASE_STUDY_PAGES.length - 1) }, (_, k) => CASE_STUDY_PAGES[(i + 1 + k) % CASE_STUDY_PAGES.length]);
};

/** Languages that have their own version of each case study; the others read the English one. */
export const caseStudyLang = (lng: string): CaseStudyLang => (lng === 'fr' || lng === 'ar' ? lng : 'en');

export const caseStudyForProject = (projectId: number) => CASE_STUDY_PAGES.find((p) => p.projectId === projectId);

// Texts already downloaded, so a page can render them on its first frame (see src/preload.ts).
const loadedStudies = new Map<string, CaseStudy>();

/** The case study's text if it has already been downloaded. */
export const loadedCaseStudy = (slug: string) => loadedStudies.get(slug) ?? null;

/** Downloads the case study's text (once) and keeps it for loadedCaseStudy. */
export const loadCaseStudy = async (slug: string) => {
  const entry = CASE_STUDY_PAGES.find((p) => p.slug === slug);
  if (!entry) return null;
  const study = (await entry.load()).default;
  loadedStudies.set(slug, study);
  return study;
};
