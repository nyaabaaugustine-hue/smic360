// Lightweight GA4 event helper. Safe to call when analytics is not loaded.
type GtagFn = (...args: any[]) => void;

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const gtag = (window as any).gtag as GtagFn | undefined;
  if (typeof gtag === 'function') {
    gtag('event', name, params);
  }
}

export function trackLead(source: string, extra: Record<string, unknown> = {}) {
  trackEvent('generate_lead', { source, ...extra });
}
