'use client';
import React from 'react';
import { trackEvent } from '@/lib/analytics';

const WA_NUMBER = '233244783099';
const WA_TEXT = encodeURIComponent(
  'Hello SMIC360, I would like to know more about your services.'
);

export default function WhatsAppFloat() {
  return (
    <>
      <style>{`
        .wa-float {
          position: fixed;
          right: 20px;
          bottom: 20px;
          z-index: 9998;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #25D366;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 28px rgba(0,0,0,0.28);
          text-decoration: none;
          transition: transform .2s, box-shadow .2s;
        }
        .wa-float:hover { transform: translateY(-3px) scale(1.04); box-shadow: 0 14px 34px rgba(0,0,0,0.34); }
        .wa-float svg { width: 30px; height: 30px; }
        @media (max-width: 640px) {
          .wa-float { right: 14px; bottom: 14px; width: 50px; height: 50px; }
          .wa-float svg { width: 26px; height: 26px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wa-float { transition: none; }
        }
      `}</style>
      <a
        className="wa-float"
        href={`https://wa.me/${WA_NUMBER}?text=${WA_TEXT}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SMIC360 on WhatsApp"
        onClick={() => trackEvent('contact_click', { method: 'whatsapp', placement: 'floating_button' })}
      >
        <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M16.04 3C8.9 3 3.1 8.8 3.1 15.94c0 2.28.6 4.5 1.73 6.46L3 29l6.78-1.78a12.9 12.9 0 0 0 6.26 1.6h.01c7.13 0 12.94-5.8 12.94-12.94C28.99 8.8 23.18 3 16.04 3Zm0 23.65h-.01a10.7 10.7 0 0 1-5.46-1.5l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.68 10.68 0 0 1-1.64-5.71c0-5.92 4.82-10.74 10.75-10.74 2.87 0 5.57 1.12 7.6 3.15a10.67 10.67 0 0 1 3.15 7.6c0 5.92-4.82 10.7-10.8 10.7Zm5.9-8.04c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.52-.16-.73.16-.22.32-.84 1.06-1.03 1.28-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6a9.7 9.7 0 0 1-1.79-2.23c-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56l-.62-.01c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.37c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.5.21 2.06.13.63-.09 1.92-.78 2.19-1.54.27-.76.27-1.41.19-1.54-.08-.14-.3-.22-.62-.38Z" />
        </svg>
      </a>
    </>
  );
}
