'use client';
import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

// Tracks outbound contact actions (phone, email, WhatsApp) across the whole site.
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest?.('a') as HTMLAnchorElement | null;
      if (!el) return;
      const href = el.getAttribute('href') || '';
      if (href.startsWith('tel:')) {
        trackEvent('contact_click', { method: 'phone', href });
      } else if (href.startsWith('mailto:')) {
        trackEvent('contact_click', { method: 'email', href });
      } else if (href.includes('wa.me') || href.includes('whatsapp')) {
        trackEvent('contact_click', { method: 'whatsapp', href });
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
