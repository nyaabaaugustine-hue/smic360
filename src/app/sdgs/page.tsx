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

const WF = {
  black: '#070303',
  dark: '#0e0b0a',
  cream: '#e2dccf',
  paper: '#fdfaf8',
  sand: '#eae5e1',
  white: '#ffffff',
  green: '#4ce0a7',
};

const SDGS = [
  {
    num: '05',
    color: '#EF402B',
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777800989/Sustainable_Development_Goal_05GenderEquality.svg_wn3i55.png',
    title: 'Gender Equality',
    headline: 'Women-Owned.\nWomen-Led.\nImpact-Driven.',
    body: 'As a woman-owned and funded company, our foundation is built on the principles of gender equality. We are dedicated to ensuring equal opportunities and fair representation within our team, and we advocate for diversity and inclusion across the industries we serve. We believe that empowering all individuals is essential for sustainable growth.',
    actions: [
      'Equal pay and equal opportunity employment across all roles',
      'Mentorship and career development programmes for women in business',
      'Advocacy for diversity and inclusion in the industries we serve',
      'Partnering with women-led suppliers and vendors in our procurement chain',
    ],
  },
  {
    num: '08',
    color: '#A21942',
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777800989/Sustainable_Development_Goal_08DecentWork.svg_kyh8nd.png',
    title: 'Decent Work & Economic Growth',
    headline: 'Creating Jobs.\nFuelling Growth.\nWorldwide.',
    body: 'We contribute to economic prosperity by creating meaningful employment opportunities and fostering a positive and inclusive work environment. Through our core business — delivering efficient advertising, innovative real estate solutions, and reliable procurement services — we drive business success for our clients, thereby fuelling broader economic growth.',
    actions: [
      'Creating and sustaining quality employment opportunities globally',
      'Fostering safe, inclusive, and rewarding workplaces for all staff',
      'Driving business growth for 80+ client companies worldwide',
      'Supporting local suppliers and contractors in our real estate and procurement projects',
    ],
  },
  {
    num: '09',
    color: '#F36D25',
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777800989/Sustainable_Development_Goal_09Indust_qzjpbr.png',
    title: 'Industry, Innovation & Infrastructure',
    headline: 'Building\nInfrastructure.\nDriving Innovation.',
    body: 'Our work directly supports the development of sustainable industries and resilient infrastructure. We continuously innovate to improve our processes and provide cutting-edge solutions. Our real estate and procurement projects contribute to building the infrastructure that supports a thriving and modern economy.',
    actions: [
      'Developing modern, sustainable residential and commercial real estate',
      'Continuously innovating our marketing, procurement, and property processes',
      'Building infrastructure that underpins growing economies worldwide',
      'Bringing cutting-edge digital marketing and technology solutions to businesses globally',
    ],
  },
];

export default function SDGsPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [active, setActive] = useState(0);
  const g = SDGS[active];

  return (
    <div className="wf-page">
      <style>{`
        .sdg-hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 4rem; align-items: center; }
        @media (max-width: 900px) { .sdg-hero-grid { grid-template-columns: 1fr; gap: 2.5rem; } }
        .sdg-content-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: start; }
        @media (max-width: 900px) { .sdg-content-grid { grid-template-columns: 1fr; gap: 2.5rem; } }
        .sdg-nav { display: flex; gap: 0; border-bottom: 1px solid rgba(7,3,3,0.08); }
        .sdg-nav-btn { flex: 1; min-width: 0; padding: 1.25rem 1.5rem; display: flex; align-items: center; gap: 1rem; cursor: pointer; border: none; background: transparent; text-align: left; border-bottom: 3px solid transparent; margin-bottom: -1px; transition: background 0.25s, border-color 0.25s; }
        .sdg-nav-btn:hover { background: rgba(7,3,3,0.03); }
        .sdg-nav-btn.active { border-bottom-color: var(--sdg-color, ${WF.green}); background: rgba(7,3,3,0.02); }
        @media (max-width: 768px) { .sdg-nav { flex-direction: column; } .sdg-nav-btn { border-bottom: none; border-left: 3px solid transparent; } .sdg-nav-btn.active { border-left-color: var(--sdg-color, ${WF.green}); border-bottom-color: transparent; } }
        .sdg-art { aspect-ratio: 1 / 1; width: 100%; max-width: 460px; margin: 0 auto; display: flex; align-items: center; justify-content: center; position: relative; }
        .sdg-art img { width: 78%; height: 78%; object-fit: contain; transition: opacity 0.4s ease, transform 0.4s ease; }
        .sdg-art::before { content: ''; position: absolute; inset: 12%; border-radius: 50%; background: radial-gradient(circle, rgba(76,224,167,0.12), transparent 70%); pointer-events: none; }
        @media (prefers-reduced-motion: reduce) { .sdg-art img { transition: none; } }
        .fade-in { animation: sdgFadeIn 0.5s ease both; }
        @keyframes sdgFadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) { .fade-in { animation: none; } }
        /* Hero text entrance */
        .sdg-hero-label { animation: sdgLabelIn 0.8s cubic-bezier(0.22,1,0.36,1) 0.35s both; }
        .sdg-line { display: block; overflow: hidden; padding-bottom: 0.12em; margin-bottom: -0.12em; }
        .sdg-line-in { display: inline-block; animation: sdgLineUp 1s cubic-bezier(0.22,1,0.36,1) both; }
        .sdg-line:nth-child(1) .sdg-line-in { animation-delay: 0.45s; }
        .sdg-line:nth-child(2) .sdg-line-in { animation-delay: 0.57s; }
        .sdg-hero-fade { animation: sdgFadeUp 0.8s cubic-bezier(0.22,1,0.36,1) 0.78s both; }
        @keyframes sdgLabelIn { from { opacity: 0; letter-spacing: 3.4px; transform: translateY(6px); } to { opacity: 1; letter-spacing: 1.6px; transform: none; } }
        @keyframes sdgLineUp { from { opacity: 0; transform: translateY(115%); } to { opacity: 1; transform: translateY(0); } }
        @keyframes sdgFadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .sdg-hero-label, .sdg-line-in, .sdg-hero-fade { animation: none !important; opacity: 1 !important; transform: none !important; } }
      `}</style>
      <ScrollReveal />
      <Navbar onBookClick={() => setBookOpen(true)} />
      <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

      {/* Hero */}
      <section style={{ background: WF.black, padding: '6rem 0 5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.05, backgroundImage: `url(${clImg(g.img, 1200)})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'blur(4px)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(7,3,3,0.92) 0%, rgba(7,3,3,0.78) 100%)' }} />
        <div className="wf-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="sdg-hero-grid">
            <div>
              <span className="wf-label sdg-hero-label" style={{ color: WF.green, display: 'block', marginBottom: '1rem' }}>
                Sustainability &amp; Impact
              </span>
              <h1 style={{ color: WF.cream, fontSize: 'clamp(2.25rem,4.5vw,3.5rem)', lineHeight: 1.05, marginBottom: '1.25rem', maxWidth: '30rem' }}>
                <span className="sdg-line"><span className="sdg-line-in">Our Commitment to</span></span>
                <span className="sdg-line"><span className="sdg-line-in"><em style={{ fontStyle: 'italic', color: WF.green }}>Global Goals</em></span></span>
              </h1>
              <p className="sdg-hero-fade" style={{ color: 'rgba(226,220,207,0.72)', fontSize: '1.0625rem', lineHeight: 1.7, maxWidth: '32rem', marginBottom: '2rem' }}>
                SMIC360 actively aligns its operations with the United Nations Sustainable Development
                Goals, ensuring that our success contributes to a better world.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {SDGS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`SDG ${s.num} ${s.title}`}
                    aria-pressed={active === i}
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 10,
                      overflow: 'hidden',
                      border: `2px solid ${active === i ? WF.cream : 'rgba(226,220,207,0.18)'}`,
                      background: 'rgba(226,220,207,0.04)',
                      cursor: 'pointer',
                      transition: 'border-color 0.25s, transform 0.25s',
                      padding: 0,
                      transform: active === i ? 'translateY(-2px)' : 'none',
                    }}
                  >
                    <Image src={s.img} alt={`SDG ${s.num}`} width={400} height={300} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </button>
                ))}
              </div>
            </div>
            <div className="sdg-art">
              <Image key={g.num} src={g.img} alt={`SDG ${g.num} — ${g.title}`} width={600} height={600} className="fade-in" style={{ width: '100%', height: 'auto' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="wf-section" style={{ background: WF.paper, borderBottom: '1px solid rgba(7,3,3,0.06)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.025, backgroundImage: `url(${clImg(g.img, 1200)})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="wf-container" style={{ maxWidth: '48rem', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.5rem,3vw,2rem)', fontWeight: 600, color: WF.black, lineHeight: 1.3, marginBottom: '1rem' }}>
            We Are <em style={{ fontStyle: 'normal', color: WF.green }}>Leaving No One Behind</em>
          </h2>
          <p style={{ fontSize: '1.0625rem', color: 'rgba(7,3,3,0.6)', lineHeight: 1.85, maxWidth: '40rem', margin: '0 auto' }}>
            Connect with us on our mission to bring change to the world, one business at a time.
            Whether you are a client, partner, or investor — your engagement with SMIC360 contributes
            to a more equal, prosperous, and innovative world.
          </p>
        </div>
      </section>

      {/* SDG Navigation */}
      <div style={{ background: WF.white, borderBottom: '1px solid rgba(7,3,3,0.08)' }}>
        <div className="wf-container" style={{ padding: 0 }}>
          <div className="sdg-nav">
            {SDGS.map((s, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`sdg-nav-btn${active === i ? ' active' : ''}`}
                style={{ ['--sdg-color' as any]: s.color }}
                aria-pressed={active === i}
              >
                <div style={{ width: 40, height: 40, borderRadius: 8, overflow: 'hidden', flexShrink: 0, border: '1px solid rgba(7,3,3,0.08)' }}>
                  <Image src={s.img} alt={`SDG ${s.num}`} width={40} height={40} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: s.color }}>
                    SDG {s.num}
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: WF.black, marginTop: 2, lineHeight: 1.25 }}>
                    {s.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SDG Content */}
      <section className="wf-section" style={{ background: WF.white }}>
        <div className="wf-container">
          <div className="sdg-content-grid fade-in" key={g.num}>
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '6px 14px',
                borderRadius: 20,
                fontSize: 10.5,
                fontWeight: 800,
                letterSpacing: 2,
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
                border: `1.5px solid ${g.color}`,
                color: g.color,
              }}>
                <Image src={g.img} alt="" width={18} height={18} style={{ width: 18, height: 18, borderRadius: 4, objectFit: 'cover' }} />
                SDG {g.num} — {g.title}
              </div>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3.5vw,2.625rem)', fontWeight: 600, color: WF.black, lineHeight: 1.05, marginBottom: '1.25rem', whiteSpace: 'pre-line' }}>
                {g.headline}
              </h2>
              <p style={{ fontSize: '1.0625rem', color: 'rgba(7,3,3,0.6)', lineHeight: 1.85, marginBottom: '2rem' }}>
                {g.body}
              </p>
              <div style={{ fontSize: 12, fontWeight: 700, color: WF.black, marginBottom: '0.875rem', fontFamily: "'IBM Plex Mono', sans-serif", letterSpacing: '0.4px' }}>
                How we deliver
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {g.actions.map((a, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: '0.9375rem', color: 'rgba(7,3,3,0.72)', lineHeight: 1.65 }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={g.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 3 }}>
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ borderRadius: 8, overflow: 'hidden', border: `1px solid ${g.color}33` }}>
              <Image src={g.img} alt={`SDG ${g.num} — ${g.title}`} width={600} height={600} style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: WF.dark, padding: '5rem 0' }}>
        <div className="wf-container" style={{ maxWidth: '48rem', textAlign: 'center' }}>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            {SDGS.map((s, i) => (
              <div key={i} style={{ width: 48, height: 48, borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(226,220,207,0.15)' }}>
                <Image src={s.img} alt={`SDG ${s.num}`} width={48} height={48} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            ))}
          </div>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3.5vw,2.5rem)', fontWeight: 600, color: WF.cream, lineHeight: 1.1, marginBottom: '1rem' }}>
            Ready to Make an <em style={{ fontStyle: 'italic', color: WF.green }}>Impact?</em>
          </h2>
          <p style={{ color: 'rgba(226,220,207,0.55)', fontSize: '1rem', marginBottom: '2rem', lineHeight: 1.7, maxWidth: '36rem', margin: '0 auto 2rem' }}>
            Connect with us on our mission to bring change to the world, one business at a time.
            Whether you are a client, partner, or investor — your engagement with SMIC360 contributes
            to a more equal, prosperous, and innovative world.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: WF.cream, color: WF.black, border: 'none', borderRadius: 4, textDecoration: 'none', cursor: 'pointer' }}>
              Contact Us →
            </Link>
            <button onClick={() => setBookOpen(true)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: 'transparent', color: WF.cream, border: `1px solid ${WF.cream}`, borderRadius: 4, cursor: 'pointer' }}>
              Book a Consultation
            </button>
          </div>
          <div style={{ marginTop: '1.5rem', fontSize: 13.5, color: 'rgba(226,220,207,0.62)', lineHeight: 1.7 }}>
            Call <a href="tel:+233244783099" style={{ color: WF.cream, textDecoration: 'underline' }}>024 478 3099</a> or email{' '}
            <a href="mailto:info@smic360.com" style={{ color: WF.cream, textDecoration: 'underline' }}>info@smic360.com</a>
          </div>
          <div style={{ marginTop: '2rem', fontSize: 11, color: 'rgba(226,220,207,0.35)', letterSpacing: '1.6px', textTransform: 'uppercase' }}>
            Building Foundations. Branding Futures. Connecting Markets.
          </div>
        </div>
      </section>

      <Footer onBookClick={() => setBookOpen(true)} />
      <ChatPanel />
    </div>
  );
}
