'use client';
import { posts, slugify } from '@/content/blog';
import { trackLead } from '@/lib/analytics';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { clImg } from '@/components/ui/cloudinary';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';

const WF = {
  black: '#070303',
  dark: '#0e0b0a',
  cream: '#e2dccf',
  paper: '#fdfaf8',
  sand: '#eae5e1',
  white: '#ffffff',
  green: '#4ce0a7',
};

const PAGE_TITLE = 'Blog & Insights | SMIC360 Limited';
const PAGE_DESC =
  'Expert insights on marketing, real estate investment, and procurement in Ghana. Actionable strategies from the SMIC360 team.';


const categories = ['All', 'Marketing', 'Real Estate', 'Procurement', 'Business'];

export default function BlogPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [readPost, setReadPost] = useState<(typeof posts)[0] | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filtered =
    activeFilter === 'All' ? posts : posts.filter((p) => p.category === activeFilter);

  return (
    <div className="wf-page">
      <style>{`
        .blog-grid { grid-template-columns: repeat(4, 1fr); }
        @media (max-width: 1024px) { .blog-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .blog-grid { grid-template-columns: 1fr; } }
      `}</style>
      <ScrollReveal />
      <Navbar onBookClick={() => setBookOpen(true)} />
      <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

      {/* Hero */}
      <section className="wf-hero">
        <div className="wf-container" style={{ position: 'relative', zIndex: 2 }}>
          <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 16 }}>
            Insights &amp; News
          </span>
          <h1 style={{ fontSize: 'clamp(2.375rem,5vw,3.25rem)', lineHeight: 1.05, marginBottom: 16 }}>
            Ideas that move business <em style={{ fontStyle: 'italic', color: WF.green }}>forward.</em>
          </h1>
          <p style={{ fontSize: 'clamp(1rem,1.4vw,1.125rem)', lineHeight: 1.7, maxWidth: '40rem', marginBottom: 0 }}>
            Expert insights on marketing, real estate, procurement, and business growth in Ghana.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="wf-section" style={{ background: WF.paper }}>
        <div className="wf-container">
          <div
            style={{
              display: 'flex',
              gap: 10,
              flexWrap: 'wrap',
              marginBottom: 44,
              justifyContent: 'center',
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                style={{
                  fontFamily: "'IBM Plex Mono', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: '0.4px',
                  padding: '10px 20px',
                  borderRadius: 4,
                  border: `1px solid ${activeFilter === cat ? WF.black : 'rgba(7,3,3,0.15)'}`,
                  background: activeFilter === cat ? WF.black : 'transparent',
                  color: activeFilter === cat ? WF.cream : WF.black,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 20,
            }}
            className="blog-grid"
          >
            {filtered.map((post, i) => (
              <article
                key={i}
                style={{
                  background: WF.white,
                  borderRadius: 8,
                  overflow: 'hidden',
                  border: '1px solid rgba(7,3,3,0.08)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16 / 9' }}>
                  <Image
                    src={clImg(post.img, 600)}
                    alt={post.title}
                    width={600}
                    height={338}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      background: WF.green,
                      color: WF.black,
                      fontSize: 10,
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 20,
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                    }}
                  >
                    {post.category}
                  </span>
                </div>
                <div style={{ padding: '16px 18px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      fontSize: 12,
                      color: 'rgba(7,3,3,0.55)',
                      marginBottom: 10,
                      alignItems: 'center',
                    }}
                  >
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Lora', serif",
                      fontSize: 19,
                      fontWeight: 600,
                      color: WF.black,
                      lineHeight: 1.3,
                      marginBottom: 8,
                    }}
                  >
                    {post.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: 'rgba(7,3,3,0.6)',
                      lineHeight: 1.7,
                      marginBottom: 12,
                    }}
                  >
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${slugify(post.title)}`}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      fontFamily: "'IBM Plex Mono', sans-serif",
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '0.4px',
                      color: WF.black,
                      textDecoration: 'none',
                    }}
                  >
                    Read Article →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ background: WF.dark, padding: '48px 0' }}>
        <div className="wf-container" style={{ maxWidth: 640, textAlign: 'center' }}>
          <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12, justifyContent: 'center' }}>
            Stay Informed
          </span>
          <h2
            style={{
              fontFamily: "'Lora', serif",
              fontSize: 'clamp(24px,3.5vw,34px)',
              fontWeight: 600,
              color: WF.cream,
              lineHeight: 1.1,
              margin: '12px 0 12px',
            }}
          >
            Get Insights Delivered to Your{' '}
            <em style={{ fontStyle: 'italic', color: WF.green }}>Inbox</em>
          </h2>
          <p style={{ color: 'rgba(226,220,207,0.55)', fontSize: 15, marginBottom: 28 }}>
            Join 500+ business leaders receiving our monthly digest on marketing, real estate
            trends, and procurement intelligence.
          </p>
          {!newsletterDone ? (
            <form
              style={{
                display: 'flex',
                gap: 12,
                maxWidth: 480,
                margin: '0 auto',
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}
              onSubmit={async (e) => {
                e.preventDefault();
                setNewsletterLoading(true);
                const formData = new FormData(e.currentTarget);
                if (String(formData.get('_gotcha') || '').trim()) {
                  setNewsletterDone(true);
                  setNewsletterLoading(false);
                  return;
                }
                try {
                  const res = await fetch('/forms.php', {
                    method: 'POST',
                    body: formData,
                    headers: { Accept: 'application/json' },
                  });
                  if (res.ok) trackLead('blog_newsletter');
                  setNewsletterDone(true);
                  setNewsletterEmail('');
                } catch (_err) {
                  // submission error suppressed
                }
                setNewsletterLoading(false);
              }}
            >
              <input type="hidden" name="_form" value="newsletter_blog" />
              <input type="hidden" name="_subject" value="Newsletter subscription (Blog)" />
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
              />
              <input
                type="email"
                name="email"
                aria-label="Email address for newsletter"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                style={{
                  flex: 1,
                  padding: '14px 18px',
                  borderRadius: 4,
                  border: `1px solid rgba(226,220,207,0.15)`,
                  background: 'rgba(226,220,207,0.07)',
                  color: WF.cream,
                  fontSize: 15,
                  outline: 'none',
                  minWidth: 200,
                  fontFamily: "'Inter', sans-serif",
                }}
              />
              <button
                type="submit"
                className="wf-btn"
                style={{
                  padding: '14px 28px',
                  whiteSpace: 'nowrap',
                  background: WF.cream,
                  color: WF.black,
                  border: 'none',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
                disabled={newsletterLoading}
              >
                {newsletterLoading ? 'Processing...' : 'Subscribe →'}
              </button>
            </form>
          ) : (
            <p style={{ color: WF.green, fontWeight: 600, fontSize: 16 }}>
              ✔ You&apos;re subscribed! Welcome to the SMIC360 community.
            </p>
          )}
          <p style={{ marginTop: 12, fontSize: 12, color: 'rgba(226,220,207,0.55)', lineHeight: 1.6 }}>
            By subscribing you agree to receive marketing emails. Unsubscribe anytime. See our <Link href="/privacy" style={{ textDecoration: 'underline', color: 'inherit' }}>Privacy Policy</Link>.
          </p>
        </div>
      </section>

      <Footer onBookClick={() => setBookOpen(true)} />
      <ChatPanel />

      {/* Article Reader Modal */}
      {mounted &&
        readPost &&
        createPortal(
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setReadPost(null);
            }}
            ref={(el) => {
              if (el) el.scrollTop = 0;
            }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(7,3,3,0.9)',
              backdropFilter: 'blur(4px)',
              zIndex: 9999,
              overflowY: 'auto',
              padding: '40px 20px',
            }}
          >
            <div
              style={{
                maxWidth: 720,
                margin: '0 auto',
                background: WF.paper,
                borderRadius: 8,
                overflow: 'hidden',
                boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
              }}
            >
              <div style={{ position: 'relative', height: 260, overflow: 'hidden' }}>
                <Image
                  src={clImg(readPost.img, 1200)}
                  alt={readPost.title}
                  width={1200}
                  height={520}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button
                  onClick={() => setReadPost(null)}
                  style={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: 'rgba(7,3,3,0.6)',
                    color: WF.cream,
                    border: 'none',
                    fontSize: 16,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'background 0.2s',
                  }}
                >
                  ✕
                </button>
                <div style={{ position: 'absolute', bottom: 16, left: 24 }}>
                  <span
                    style={{
                      background: WF.green,
                      color: WF.black,
                      fontSize: 10,
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 20,
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                    }}
                  >
                    {readPost.category}
                  </span>
                </div>
              </div>
              <div style={{ padding: '28px 32px 36px' }}>
                <div
                  style={{
                    display: 'flex',
                    gap: 12,
                    fontSize: 12,
                    color: 'rgba(7,3,3,0.55)',
                    marginBottom: 14,
                    alignItems: 'center',
                  }}
                >
                  <span>{readPost.date}</span>
                  <span>·</span>
                  <span>{readPost.readTime}</span>
                </div>
                <h2
                  style={{
                    fontFamily: "'Lora', serif",
                    fontSize: 'clamp(20px,3vw,28px)',
                    fontWeight: 600,
                    color: WF.black,
                    lineHeight: 1.2,
                    marginBottom: 20,
                  }}
                >
                  {readPost.title}
                </h2>
                <div
                  style={{
                    fontSize: 15.5,
                    color: 'rgba(7,3,3,0.55)',
                    lineHeight: 1.82,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {readPost.full}
                </div>
              </div>
              <div
                style={{
                  padding: '16px 32px 24px',
                  borderTop: '1px solid rgba(226,220,207,0.15)',
                  display: 'flex',
                  gap: 10,
                  flexWrap: 'wrap',
                }}
              >
                <button
                  onClick={() => {
                    setReadPost(null);
                    setBookOpen(true);
                  }}
                  style={{
                    fontFamily: "'IBM Plex Mono', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: '0.4px',
                    padding: '12px 24px',
                    background: WF.black,
                    color: WF.cream,
                    border: 'none',
                    borderRadius: 4,
                    cursor: 'pointer',
                  }}
                >
                  Book A Consultation
                </button>
                <Link
                  href={`/blog/${slugify(readPost.title)}`}
                  onClick={() => setReadPost(null)}
                  style={{
                    fontFamily: "'IBM Plex Mono', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: '0.4px',
                    padding: '12px 24px',
                    background: 'transparent',
                    color: WF.black,
                    border: `1px solid ${WF.black}`,
                    borderRadius: 4,
                    textDecoration: 'none',
                    display: 'inline-block',
                  }}
                >
                  Open Full Page →
                </Link>
                <button
                  onClick={() => setReadPost(null)}
                  style={{
                    fontFamily: "'IBM Plex Mono', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: '0.4px',
                    padding: '12px 24px',
                    background: 'transparent',
                    color: WF.black,
                    border: `1px solid ${WF.black}`,
                    borderRadius: 4,
                    cursor: 'pointer',
                  }}
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
