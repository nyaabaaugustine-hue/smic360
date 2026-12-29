'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { clImg } from '@/components/ui/cloudinary';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';
import { BlogPost, slugify } from '@/content/blog';

const WF = {
  black: '#070303',
  dark: '#0e0b0a',
  cream: '#e2dccf',
  paper: '#fdfaf8',
  sand: '#eae5e1',
  white: '#ffffff',
  green: '#4ce0a7',
};

export default function BlogArticle({
  post,
  allPosts,
}: {
  post: BlogPost;
  allPosts: BlogPost[];
}) {
  const [bookOpen, setBookOpen] = useState(false);
  const related = allPosts.filter((p) => p.title !== post.title).slice(0, 3);

  return (
    <div className="wf-page">
      <ScrollReveal />
      <Navbar onBookClick={() => setBookOpen(true)} />
      <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

      <section className="wf-hero">
        <div className="wf-container" style={{ position: 'relative', zIndex: 2, maxWidth: '48rem' }}>
          <Link
            href="/blog"
            style={{
              display: 'inline-block',
              marginBottom: 20,
              fontFamily: "'IBM Plex Mono', sans-serif",
              fontSize: 12,
              letterSpacing: '0.4px',
              color: WF.green,
              textDecoration: 'none',
            }}
          >
            ← All Insights
          </Link>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18, alignItems: 'center' }}>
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
              {post.category}
            </span>
            <span style={{ fontSize: 12, color: 'rgba(226,220,207,0.6)' }}>{post.date}</span>
            <span style={{ fontSize: 12, color: 'rgba(226,220,207,0.6)' }}>·</span>
            <span style={{ fontSize: 12, color: 'rgba(226,220,207,0.6)' }}>{post.readTime}</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.9rem,4vw,3rem)', lineHeight: 1.12, color: WF.cream, marginBottom: 16 }}>
            {post.title}
          </h1>
         <p style={{ fontSize: 'clamp(1rem,1.4vw,1.125rem)', lineHeight: 1.7, color: 'rgba(226,220,207,0.72)', marginBottom: 0 }}>
            {post.excerpt}
          </p>
        </div>
      </section>

      <section className="wf-section" style={{ background: WF.paper, paddingTop: '3rem' }}>
        <div className="wf-container" style={{ maxWidth: '48rem' }}>
          <div style={{ borderRadius: 8, overflow: 'hidden', aspectRatio: '16 / 9', marginBottom: '2.5rem' }}>
            <Image
              src={clImg(post.img, 1200)}
              alt={post.title}
              width={1200}
              height={675}
              priority
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div
            style={{
              fontSize: 17,
              color: 'rgba(7,3,3,0.78)',
              lineHeight: 1.85,
              whiteSpace: 'pre-line',
            }}
          >
            {post.full}
          </div>

          <div
            style={{
              marginTop: '2.5rem',
              padding: '1.75rem',
              borderRadius: 8,
              background: WF.sand,
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <h3 style={{ fontFamily: "'Lora', serif", fontSize: '1.25rem', fontWeight: 600, color: WF.black, marginBottom: 4 }}>
                Need help with this?
              </h3>
              <p style={{ color: 'rgba(7,3,3,0.6)', fontSize: '0.9rem', margin: 0 }}>
                Talk to the SMIC360 team about your project.
              </p>
            </div>
            <button
              onClick={() => setBookOpen(true)}
              style={{
                fontFamily: "'IBM Plex Mono', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.4px',
                padding: '13px 24px',
                background: WF.black,
                color: WF.cream,
                border: 'none',
                borderRadius: 4,
                cursor: 'pointer',
              }}
            >
              Book a free call
            </button>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="wf-section" style={{ background: WF.sand, paddingTop: '3.5rem' }}>
          <div className="wf-container">
            <span className="wf-label" style={{ color: WF.black, display: 'block', marginBottom: 8 }}>
              Keep Reading
            </span>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.5rem,3vw,2rem)', fontWeight: 600, color: WF.black, marginBottom: '1.75rem' }}>
              More <em style={{ fontStyle: 'italic' }}>insights</em>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
              {related.map((p) => (
                <Link
                  key={p.title}
                  href={`/blog/${slugify(p.title)}`}
                  style={{
                    background: WF.white,
                    borderRadius: 8,
                    overflow: 'hidden',
                    border: '1px solid rgba(7,3,3,0.08)',
                    textDecoration: 'none',
                    display: 'block',
                  }}
                >
                  <div style={{ aspectRatio: '16 / 9', overflow: 'hidden' }}>
                    <Image width={600} height={338} src={clImg(p.img, 600)} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  <div style={{ padding: '14px 16px 18px' }}>
                    <span style={{ fontSize: 11, color: WF.green, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>
                      {p.category}
                    </span>
                    <h3 style={{ fontFamily: "'Lora', serif", fontSize: 17, fontWeight: 600, color: WF.black, lineHeight: 1.35, margin: '8px 0 0' }}>
                      {p.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ChatPanel />
      <Footer onBookClick={() => setBookOpen(true)} />
    </div>
  );
}
