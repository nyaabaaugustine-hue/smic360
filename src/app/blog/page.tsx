'use client';
import { posts, slugify } from '@/content/blog';
import { trackLead } from '@/lib/analytics';

import React, { useState } from 'react';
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

const categories = ['All', 'Marketing', 'Real Estate', 'Procurement', 'Business'];

export default function BlogPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [newsletterLoading, setNewsletterLoading] = useState(false);

  const filtered =
    activeFilter === 'All' ? posts : posts.filter((p) => p.category === activeFilter);
  const [featured, ...rest] = filtered;

  const countFor = (cat: string) =>
    cat === 'All' ? posts.length : posts.filter((p) => p.category === cat).length;

  return (
    <div className="wf-page">
      <style>{`
        .blg-label {
          font-family: 'Geist', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.6px;
          text-transform: uppercase;
        }

        /* Hero */
        .blg-hero {
          position: relative;
          overflow: hidden;
          background: ${WF.black};
          color: ${WF.cream};
          padding: 9rem 0 5rem;
        }
        @media (max-width: 768px) { .blg-hero { padding: 7rem 0 3.5rem; } }
        .blg-hero::before {
          content: "";
          position: absolute;
          width: 560px;
          height: 560px;
          right: -180px;
          top: -220px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(76,224,167,0.16), transparent 70%);
          pointer-events: none;
        }
        .blg-hero-inner { position: relative; z-index: 1; max-width: 48rem; }
        .blg-hero .blg-label { color: ${WF.green}; display: block; margin-bottom: 1.1rem; }
        .blg-hero h1 {
          font-family: 'Lora', serif;
          font-size: clamp(2.35rem, 5vw, 4rem);
          font-weight: 600;
          line-height: 1.05;
          letter-spacing: -0.01em;
          color: ${WF.cream};
          margin: 0 0 1.25rem;
        }
        .blg-hero h1 em { font-style: italic; color: ${WF.green}; }
        .blg-hero p {
          color: rgba(226,220,207,0.72);
          font-size: 1.1rem;
          line-height: 1.7;
          max-width: 36rem;
          margin: 0;
        }
        .blg-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem 1.4rem;
          margin-top: 2rem;
          padding-top: 1.4rem;
          border-top: 1px solid rgba(226,220,207,0.14);
          font-family: 'Geist', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.1px;
          text-transform: uppercase;
          color: rgba(226,220,207,0.55);
        }
        .blg-hero-meta span { display: inline-flex; align-items: center; gap: 0.5rem; }
        .blg-hero-meta i { width: 5px; height: 5px; border-radius: 50%; background: ${WF.green}; }

        /* Main */
        .blg-main { background: ${WF.paper}; padding: 4.5rem 0 6rem; }
        @media (max-width: 768px) { .blg-main { padding: 3rem 0 4rem; } }

        /* Filter tabs */
        .blg-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 2.75rem;
        }
        .blg-tab {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 10px 18px;
          border-radius: 40px;
          border: 1px solid rgba(7,3,3,0.16);
          background: transparent;
          color: ${WF.black};
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12.5px;
          font-weight: 600;
          letter-spacing: 0.3px;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
        }
        .blg-tab:hover { border-color: ${WF.black}; }
        .blg-tab:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 2px; }
        .blg-tab.active { background: ${WF.black}; border-color: ${WF.black}; color: ${WF.cream}; }
        .blg-tab-count {
          font-size: 10.5px;
          opacity: 0.55;
          padding: 1px 6px;
          border-radius: 20px;
          background: rgba(7,3,3,0.07);
        }
        .blg-tab.active .blg-tab-count { background: rgba(226,220,207,0.16); opacity: 0.9; }

        /* Featured card */
        .blg-featured {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
          background: ${WF.white};
          border: 1px solid rgba(7,3,3,0.08);
          border-radius: 18px;
          overflow: hidden;
          margin-bottom: 2.25rem;
          text-decoration: none;
          color: inherit;
          box-shadow: 0 18px 50px rgba(7,3,3,0.06);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .blg-featured:hover { transform: translateY(-4px); box-shadow: 0 28px 60px rgba(7,3,3,0.12); }
        .blg-featured:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 3px; }
        @media (max-width: 900px) { .blg-featured { grid-template-columns: 1fr; } }
        .blg-media {
          position: relative;
          overflow: hidden;
          background: ${WF.sand};
          aspect-ratio: 16 / 9;
        }
        .blg-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.9s cubic-bezier(0.22,1,0.36,1);
        }
        .blg-featured:hover .blg-media img,
        .blg-card:hover .blg-media img { transform: scale(1.06); }
        .blg-featured .blg-media { aspect-ratio: auto; min-height: 100%; }
        @media (max-width: 900px) { .blg-featured .blg-media { aspect-ratio: 16 / 9; } }
        .blg-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 2;
          background: ${WF.black};
          color: ${WF.green};
          font-family: 'Geist', sans-serif;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          padding: 6px 12px;
          border-radius: 30px;
        }
        .blg-featured-body {
          padding: 2.4rem 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        @media (max-width: 600px) { .blg-featured-body { padding: 1.5rem 1.4rem 1.7rem; } }
        .blg-kicker {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.4px;
          color: #0b6b4c;
          margin-bottom: 0.9rem;
        }
        .blg-featured h2 {
          font-family: 'Lora', serif;
          font-size: clamp(1.5rem, 2.4vw, 2.05rem);
          font-weight: 600;
          line-height: 1.2;
          color: ${WF.black};
          margin: 0 0 0.9rem;
        }
        .blg-excerpt {
          color: #5a5a5a;
          font-size: 0.95rem;
          line-height: 1.75;
          margin: 0;
        }
        .blg-featured .blg-excerpt { font-size: 1rem; }
        .blg-more {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 1.5rem;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12.5px;
          font-weight: 600;
          letter-spacing: 0.4px;
          color: ${WF.black};
        }
        .blg-more span { transition: transform 0.25s ease; display: inline-block; }
        .blg-featured:hover .blg-more span,
        .blg-card:hover .blg-more span { transform: translateX(4px); }

        /* Grid cards */
        .blg-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.5rem;
        }
        @media (max-width: 1024px) { .blg-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 640px) { .blg-grid { grid-template-columns: 1fr; gap: 1.15rem; } }
        .blg-card {
          display: flex;
          flex-direction: column;
          background: ${WF.white};
          border: 1px solid rgba(7,3,3,0.08);
          border-radius: 16px;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .blg-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 22px 46px rgba(7,3,3,0.1);
          border-color: rgba(7,3,3,0.14);
        }
        .blg-card:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 3px; }
        .blg-card-body {
          padding: 1.35rem 1.4rem 1.5rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .blg-card h3 {
          font-family: 'Lora', serif;
          font-size: 1.22rem;
          font-weight: 600;
          line-height: 1.28;
          color: ${WF.black};
          margin: 0 0 0.65rem;
        }
        .blg-card .blg-excerpt {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          font-size: 0.9rem;
        }
        .blg-card .blg-more { margin-top: 1.15rem; padding-top: 0.95rem; border-top: 1px solid rgba(7,3,3,0.08); }

        .blg-empty {
          text-align: center;
          color: #5a5a5a;
          padding: 2.5rem 0;
        }

        /* Newsletter */
        .blg-news {
          position: relative;
          overflow: hidden;
          background: ${WF.dark};
          color: ${WF.cream};
          padding: 5rem 0;
        }
        .blg-news::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 0%, rgba(76,224,167,0.14), transparent 62%);
          pointer-events: none;
        }
        .blg-news-inner { position: relative; z-index: 1; max-width: 40rem; margin: 0 auto; text-align: center; }
        .blg-news .blg-label { color: ${WF.green}; display: block; margin-bottom: 1rem; }
        .blg-news h2 {
          font-family: 'Lora', serif;
          font-size: clamp(1.75rem, 3.4vw, 2.5rem);
          font-weight: 600;
          line-height: 1.12;
          color: ${WF.cream};
          margin: 0 0 1rem;
        }
        .blg-news h2 em { font-style: italic; color: ${WF.green}; }
        .blg-news > div > p {
          color: rgba(226,220,207,0.68);
          font-size: 0.98rem;
          line-height: 1.7;
          margin: 0 auto 1.9rem;
          max-width: 30rem;
        }
        .blg-form {
          display: flex;
          gap: 0.6rem;
          max-width: 480px;
          margin: 0 auto;
          flex-wrap: wrap;
        }
        .blg-form input[type="email"] {
          flex: 1;
          min-width: 200px;
          padding: 14px 16px;
          border-radius: 8px;
          border: 1px solid rgba(226,220,207,0.2);
          background: rgba(226,220,207,0.07);
          color: ${WF.cream};
          font-family: 'Inter', sans-serif;
          font-size: 14.5px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .blg-form input[type="email"]::placeholder { color: rgba(226,220,207,0.42); }
        .blg-form input[type="email"]:focus {
          border-color: ${WF.green};
          box-shadow: 0 0 0 4px rgba(76,224,167,0.2);
        }
        .blg-subscribe {
          padding: 14px 26px;
          border-radius: 8px;
          border: none;
          background: ${WF.cream};
          color: ${WF.black};
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.4px;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .blg-subscribe:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(226,220,207,0.2); }
        .blg-subscribe:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 3px; }
        .blg-subscribe:disabled { opacity: 0.7; cursor: not-allowed; transform: none; box-shadow: none; }
        .blg-fine {
          margin-top: 1rem;
          font-size: 12px;
          line-height: 1.65;
          color: rgba(226,220,207,0.5);
        }
        .blg-fine a { color: inherit; text-decoration: underline; }
        .blg-done {
          color: ${WF.green};
          font-family: 'Lora', serif;
          font-size: 1.2rem;
          font-weight: 600;
          margin: 0;
        }
        .blg-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }

        @media (prefers-reduced-motion: reduce) {
          .blg-featured, .blg-card, .blg-media img, .blg-more span, .blg-subscribe { transition: none !important; }
          .blg-featured:hover, .blg-card:hover, .blg-subscribe:hover { transform: none; }
          .blg-featured:hover .blg-media img, .blg-card:hover .blg-media img { transform: none; }
        }
      `}</style>

      <ScrollReveal />
      <Navbar onBookClick={() => setBookOpen(true)} />
      <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

      {/* Hero */}
      <section className="blg-hero">
        <div className="wf-container blg-hero-inner">
          <span className="blg-label">Insights &amp; News</span>
          <h1>
            Ideas that move business <em>forward.</em>
          </h1>
          <p>
            Expert insights on marketing, real estate, procurement, and business growth in Ghana.
          </p>
          <div className="blg-hero-meta">
            <span><i />Marketing</span>
            <span><i />Real Estate</span>
            <span><i />Procurement</span>
            <span><i />Business</span>
          </div>
        </div>
      </section>

      {/* Filter + Posts */}
      <section className="blg-main">
        <div className="wf-container">
          <div className="blg-tabs" role="tablist" aria-label="Filter articles by topic">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
                className={`blg-tab${activeFilter === cat ? ' active' : ''}`}
              >
                {cat}
                <span className="blg-tab-count">{countFor(cat)}</span>
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="blg-empty">No articles in this topic yet.</p>
          ) : (
            <>
              {/* Featured article */}
              {featured && (
                <Link
                  href={`/blog/${slugify(featured.title)}`}
                  className="blg-featured"
                  aria-label={`Read article: ${featured.title}`}
                >
                  <div className="blg-media">
                    <Image
                      src={clImg(featured.img, 900)}
                      alt={featured.title}
                      width={900}
                      height={600}
                      sizes="(max-width: 900px) 100vw, 55vw"
                    />
                    <span className="blg-badge">{featured.category}</span>
                  </div>
                  <div className="blg-featured-body">
                    <div className="blg-kicker">{featured.date} · {featured.readTime}</div>
                    <h2>{featured.title}</h2>
                    <p className="blg-excerpt">{featured.excerpt}</p>
                    <span className="blg-more">Read Article <span aria-hidden="true">→</span></span>
                  </div>
                </Link>
              )}

              {/* Remaining articles */}
              {rest.length > 0 && (
                <div className="blg-grid">
                  {rest.map((post) => (
                    <Link
                      key={post.title}
                      href={`/blog/${slugify(post.title)}`}
                      className="blg-card"
                      aria-label={`Read article: ${post.title}`}
                    >
                      <div className="blg-media">
                        <Image
                          src={clImg(post.img, 600)}
                          alt={post.title}
                          width={600}
                          height={338}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <span className="blg-badge">{post.category}</span>
                      </div>
                      <div className="blg-card-body">
                        <div className="blg-kicker">{post.date} · {post.readTime}</div>
                        <h3>{post.title}</h3>
                        <p className="blg-excerpt">{post.excerpt}</p>
                        <span className="blg-more">Read Article <span aria-hidden="true">→</span></span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="blg-news">
        <div className="wf-container blg-news-inner">
          <span className="blg-label">Stay Informed</span>
          <h2>
            Get insights delivered to your <em>inbox</em>
          </h2>
          <p>
            Monthly notes on marketing, real estate and procurement in Ghana. No spam. Unsubscribe
            anytime.
          </p>
          {!newsletterDone ? (
            <form
              className="blg-form"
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
                  if (res.ok) {
                    trackLead('blog_newsletter');
                    setNewsletterDone(true);
                    setNewsletterEmail('');
                  }
                } catch {
                  /* keep form open so the visitor can try again */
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
                className="blg-hp"
              />
              <input
                type="email"
                name="email"
                aria-label="Email address for newsletter"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                autoComplete="email"
              />
              <button type="submit" className="blg-subscribe" disabled={newsletterLoading}>
                {newsletterLoading ? 'Processing...' : 'Subscribe →'}
              </button>
            </form>
          ) : (
            <p className="blg-done" role="status">✔ You&apos;re subscribed! Welcome to the SMIC360 community.</p>
          )}
          <p className="blg-fine">
            By subscribing you agree to receive marketing emails. Unsubscribe anytime. See our{' '}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </div>
      </section>

      <Footer onBookClick={() => setBookOpen(true)} />
      <ChatPanel />
    </div>
  );
}
