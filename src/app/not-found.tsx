'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';
import { useState } from 'react';

const WF = {
  black: '#070303',
  dark: '#0e0b0a',
  cream: '#e2dccf',
  paper: '#fdfaf8',
  sand: '#eae5e1',
  white: '#ffffff',
  green: '#4ce0a7',
};

export default function NotFound() {
  const [bookOpen, setBookOpen] = useState(false);

  return (
    <div className="wf-page">
      <ScrollReveal />
      <Navbar onBookClick={() => setBookOpen(true)} />
      <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

      <section
        style={{
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: WF.paper,
          padding: '80px 0',
        }}
      >
        <div className="wf-container" style={{ maxWidth: '40rem', textAlign: 'center' }}>
          <span
            className="wf-label"
            style={{ color: WF.green, display: 'block', marginBottom: 12 }}
          >
            404 — Page Not Found
          </span>
          <h1
            style={{
              fontFamily: "'Lora', serif",
              fontSize: 'clamp(4rem, 12vw, 8rem)',
              fontWeight: 600,
              color: WF.black,
              lineHeight: 1,
              marginBottom: 16,
            }}
          >
            404
          </h1>
          <h2
            style={{
              fontFamily: "'Lora', serif",
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              fontWeight: 600,
              color: WF.black,
              marginBottom: 16,
            }}
          >
            This page wandered off
          </h2>
          <p
            style={{
              fontSize: 15.5,
              color: 'rgba(7,3,3,0.55)',
              lineHeight: 1.8,
              marginBottom: 32,
            }}
          >
            The page you are looking for does not exist or has moved. Use the links below to get back on track, or book a call with our team.
          </p>
          <div
            style={{
              display: 'flex',
              gap: 14,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Link
              href="/"
              style={{
                fontFamily: "'IBM Plex Mono', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.4px',
                padding: '13px 30px',
                background: WF.black,
                color: WF.cream,
                borderRadius: 4,
                textDecoration: 'none',
              }}
            >
              Back to Home
            </Link>
            <button
              onClick={() => setBookOpen(true)}
              style={{
                fontFamily: "'IBM Plex Mono', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.4px',
                padding: '13px 30px',
                background: 'transparent',
                color: WF.black,
                border: `1px solid ${WF.black}`,
                borderRadius: 4,
                cursor: 'pointer',
              }}
            >
              Book a Call
            </button>
          </div>
          <div
            style={{
              marginTop: 40,
              display: 'flex',
              gap: 16,
              justifyContent: 'center',
              flexWrap: 'wrap',
              fontSize: 13,
            }}
          >
            {[
              { href: '/solutions', label: 'Solutions' },
              { href: '/about', label: 'About' },
              { href: '/portfolio', label: 'Portfolio' },
              { href: '/blog', label: 'Blog' },
              { href: '/contact', label: 'Contact' },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  color: WF.green,
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer onBookClick={() => setBookOpen(true)} />
      <ChatPanel />
    </div>
  );
}
