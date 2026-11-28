import { useEffect, useRef } from 'react';
import { trackJourney } from '@/lib/analytics';
import type { SendStatus } from '@/components/contact/PaperPlaneButton';

export function useContactJourney(step: number, status: SendStatus) {
  const state = useRef({ started: false, step, status, exited: false, seen: new Set<number>(), lastStatus: status });
  state.current.step = step;
  state.current.status = status;
  const start = () => {
    if (state.current.started) return;
    state.current.started = true;
    trackJourney('contact_form_start');
    state.current.seen.add(state.current.step);
    trackJourney('contact_form_step', { step_index: state.current.step + 1 });
  };
  useEffect(() => {
    const current = state.current;
    if (current.started && !current.seen.has(step)) {
      current.seen.add(step);
      trackJourney(step === 5 ? 'contact_form_review' : 'contact_form_step', { step_index: step + 1 });
    }
  }, [step]);
  useEffect(() => {
    const current = state.current;
    if (status !== current.lastStatus) {
      if (status === 'sent') trackJourney('contact_form_success');
      if (status === 'error') trackJourney('contact_form_error');
      if (current.lastStatus === 'sent' && status === 'idle') {
        current.started = false; current.exited = false; current.seen.clear();
      }
      current.lastStatus = status;
    }
  }, [status]);
  useEffect(() => {
    const exit = () => {
      const current = state.current;
      if (!current.started || current.exited || current.status === 'sent' || current.status === 'sending') return;
      current.exited = true;
      trackJourney('contact_form_exit', { step_index: current.step + 1 });
    };
    const resume = () => { state.current.exited = false; };
    window.addEventListener('pagehide', exit);
    window.addEventListener('pageshow', resume);
    return () => { exit(); window.removeEventListener('pagehide', exit); window.removeEventListener('pageshow', resume); };
  }, []);
  return start;
}
