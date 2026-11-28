/** Only fixed event names and non-content dimensions are accepted. Never pass form values. */
export type JourneyEvent = 'case_study_view' | 'contact_click' | 'contact_form_start' | 'contact_form_step' | 'contact_form_review' | 'contact_form_success' | 'contact_form_error' | 'contact_form_exit';
type Dimensions = {
  project_id?: number;
  step_index?: number;
  placement?: 'header' | 'hero' | 'article' | 'other';
  language?: 'fr' | 'en' | 'ar' | 'es' | 'it' | 'ru' | 'hi';
};
export const trackJourney = (event: JourneyEvent, dimensions: Dimensions = {}) => {
  if (typeof window === 'undefined' || navigator.doNotTrack === '1') return;
  if (window.location.protocol !== 'https:' || !['maminegh.com', 'www.maminegh.com'].includes(window.location.hostname)) return;
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
  // Explicitly copy dimensions: no spreading of event objects, URLs, or form data.
  const params: Record<string, string | number> = { send_to: 'G-WJ17T7CYTE', transport_type: 'beacon' };
  if (Number.isInteger(dimensions.project_id)) params.project_id = dimensions.project_id!;
  if (Number.isInteger(dimensions.step_index)) params.step_index = dimensions.step_index!;
  if (dimensions.placement) params.placement = dimensions.placement;
  if (dimensions.language) params.language = dimensions.language;
  // Override implicit URL metadata: query strings, fragments and referrers are excluded.
  params.page_location = window.location.origin + window.location.pathname;
  params.page_referrer = '';
  try { analytics.gtag?.('event', event, params); } catch { /* Analytics cannot block navigation or submission. */ }
};
