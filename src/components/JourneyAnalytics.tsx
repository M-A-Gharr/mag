import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { CASE_STUDY_PAGES } from '@/content/caseStudies';
import { caseStudySlugAt } from '@/i18n/paths';
import { trackJourney } from '@/lib/analytics';

export default function JourneyAnalytics() {
  const { pathname, key } = useLocation();
  const lastView = useRef('');
  useEffect(() => {
    const entry = CASE_STUDY_PAGES.find((page) => page.slug === caseStudySlugAt(pathname));
    if (entry && lastView.current !== key + pathname) {
      trackJourney('case_study_view', { project_id: entry.projectId, language: pathname.startsWith('/fr/') ? 'fr' : pathname.startsWith('/ar/') ? 'ar' : 'en' });
    }
    lastView.current = key + pathname;
  }, [pathname, key]);
  useEffect(() => {
    const click = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!link) return;
      const href = new URL(link.getAttribute('href')!, window.location.href);
      if (href.origin !== window.location.origin || href.hash !== '#contact') return;
      trackJourney('contact_click', { placement: link.closest('header') ? 'header' : link.closest('#hero') ? 'hero' : link.closest('article') ? 'article' : 'other' });
    };
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, []);
  return null;
}
