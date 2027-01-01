'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { clImg } from '@/components/ui/cloudinary';
import { createPortal } from 'react-dom';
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

/* ── Gallery data ── */
const galleryImages = [
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740050/IMG_9282_wurlft.jpg', caption: 'Main Entrance Gate', tag: 'Exterior', featured: true },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740050/IMG_9269_dwamrt.jpg', caption: 'Estate Overview', tag: 'Aerial', featured: true },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740051/IMG_9274_ycespr.jpg', caption: 'Residential Units', tag: 'Exterior', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740054/IMG_9272_mq8wja.jpg', caption: 'Landscaped Gardens', tag: 'Grounds', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740059/IMG_9276_yv0mxx.jpg', caption: 'Interior Living Room', tag: 'Interior', featured: true },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740085/IMG_9270_gd8psk.jpg', caption: 'Master Bedroom', tag: 'Interior', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740094/IMG_9280_idqvkd.jpg', caption: 'Modern Kitchen', tag: 'Interior', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740095/IMG_9283_pzuadx.jpg', caption: 'Dining Area', tag: 'Interior', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740100/IMG_9286_c23rad.jpg', caption: 'Bathroom & Finishes', tag: 'Interior', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740108/IMG_9277_xtj3z6.jpg', caption: 'Front Façade', tag: 'Exterior', featured: true },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740116/IMG_9287_wfqkka.jpg', caption: 'Private Parking', tag: 'Grounds', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740121/IMG_9296_fudrfg.jpg', caption: 'Street View', tag: 'Exterior', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740127/IMG_9290_sukybv.jpg', caption: 'Community Area', tag: 'Grounds', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740131/IMG_9292_wfk4t7.jpg', caption: 'Side Garden', tag: 'Grounds', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740132/IMG_9291_rmaxrk.jpg', caption: 'Rear Exterior View', tag: 'Exterior', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740133/IMG_9289_ppuvp4.jpg', caption: 'Building Details', tag: 'Exterior', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740134/IMG_9300_usbzke.jpg', caption: 'Utility Infrastructure', tag: 'Grounds', featured: false },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740134/IMG_9278_xnlknf.jpg', caption: 'Evening Ambience', tag: 'Exterior', featured: true },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740139/IMG_9304_orvwtw.jpg', caption: 'Construction Quality', tag: 'Exterior', featured: false },
];

const TAGS = ['All', 'Exterior', 'Interior', 'Grounds', 'Aerial'];

const features = [
  { title: 'Gated & Secured 24/7', desc: 'Controlled access, 24/7 security personnel, and a peaceful neighbourhood for your family.' },
  { title: 'Modern Architecture', desc: 'Contemporary designs blending aesthetics with functionality and premium finishes.' },
  { title: 'Prime Accra Location', desc: 'Serene locality with convenient access to Accra\'s key commercial hubs and the airport.' },
  { title: 'Premium Finishes', desc: 'Quality materials and craftsmanship in every unit, built for long-term value.' },
  { title: 'Investment-Grade ROI', desc: 'High appreciation potential in one of Ghana\'s fastest-growing real estate corridors.' },
  { title: 'Smart Home Ready', desc: 'Modern infrastructure supporting smart home technology and reliable utilities.' },
];

/* ── Lightbox ── */
function Lightbox({ images, index, onClose, onPrev, onNext, onJump }: { images: typeof galleryImages; index: number; onClose: () => void; onPrev: () => void; onNext: () => void; onJump: (i: number) => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose, onPrev, onNext]);
  useEffect(() => { document.documentElement.style.overflow = 'hidden'; return () => { document.documentElement.style.overflow = ''; }; }, []);

  if (!mounted) return null;

  return createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 999999, background: 'rgba(7,3,3,0.98)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }} onClick={onClose}>
      <button onClick={onClose} type="button" style={{ position: 'fixed', top: 16, right: 16, width: 40, height: 40, borderRadius: '50%', background: 'rgba(226,220,207,0.1)', border: '1px solid rgba(226,220,207,0.2)', color: WF.cream, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 3 }}>✕</button>
      <button onClick={(e) => { e.stopPropagation(); onPrev(); }} type="button" style={{ position: 'fixed', top: '50%', left: 16, transform: 'translateY(-50%)', width: 44, height: 44, borderRadius: '50%', background: 'rgba(226,220,207,0.1)', border: '1px solid rgba(226,220,207,0.2)', color: WF.cream, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 3 }}>‹</button>
      <button onClick={(e) => { e.stopPropagation(); onNext(); }} type="button" style={{ position: 'fixed', top: '50%', right: 16, transform: 'translateY(-50%)', width: 44, height: 44, borderRadius: '50%', background: 'rgba(226,220,207,0.1)', border: '1px solid rgba(226,220,207,0.2)', color: WF.cream, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 3 }}>›</button>
      <Image width={1200} height={800} src={images[index].src} alt={images[index].caption} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '90vw', maxHeight: '80vh', objectFit: 'contain', borderRadius: 8, boxShadow: '0 32px 80px rgba(0,0,0,0.6)' }} />
      <div style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', background: 'rgba(226,220,207,0.1)', backdropFilter: 'blur(8px)', border: '1px solid rgba(226,220,207,0.15)', color: WF.cream, padding: '6px 18px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>{index + 1} / {images.length}</div>
      <div style={{ position: 'fixed', bottom: 60, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 7, maxWidth: '90vw', overflowX: 'auto' }}>
        {images.map((img, i) => (
          <button key={i} onClick={(e) => { e.stopPropagation(); onJump(i); }} type="button" style={{ width: i === index ? 22 : 8, height: 8, borderRadius: 4, background: i === index ? WF.green : 'rgba(226,220,207,0.3)', border: 'none', cursor: 'pointer', transition: 'all 0.22s', padding: 0, flexShrink: 0 }} />
        ))}
      </div>
    </div>,
    document.body
  );
}

export default function PhoenixEnclavePage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [lbIndex, setLbIndex] = useState<number | null>(null);
  const [activeTag, setActiveTag] = useState('All');
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const filtered = activeTag === 'All' ? galleryImages : galleryImages.filter((g) => g.tag === activeTag);

  const handlePrev = useCallback(() => { setLbIndex((i) => (i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length)); }, []);
  const handleNext = useCallback(() => { setLbIndex((i) => (i === null ? null : (i + 1) % galleryImages.length)); }, []);

  return (
    <div className="wf-page">
      <ScrollReveal />
      <Navbar onBookClick={() => setBookOpen(true)} />
      <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Residence', name: 'The Phoenix Enclave', address: { '@type': 'PostalAddress', streetAddress: 'Community 20, Lashibi, off Spintex Road', addressLocality: 'Accra', addressCountry: 'GH' }, numberOfRooms: 24 }) }} />
      {lbIndex !== null && <Lightbox images={galleryImages} index={lbIndex} onClose={() => setLbIndex(null)} onPrev={handlePrev} onNext={handleNext} onJump={(i) => setLbIndex(i)} />}

      {/* Hero */}
      <section style={{ position: 'relative', height: '70vh', minHeight: 480, overflow: 'hidden' }}>
        <Image width={1600} height={900} src={clImg(galleryImages[1].src, 1400)} alt="Phoenix Enclave" priority style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(7,3,3,0.3) 0%, rgba(7,3,3,0.85) 100%)' }} />
        <div className="wf-container" style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: 48 }}>
          <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>Flagship Real Estate Development</span>
          <h1 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: 600, color: WF.cream, lineHeight: 1.05, marginBottom: 16 }}>The Phoenix Enclave</h1>
          <p style={{ color: 'rgba(226,220,207,0.72)', fontSize: '1.125rem', lineHeight: 1.7, maxWidth: '34rem', marginBottom: 24 }}>
            A modern gated community designed for comfort, security, and long-term value — right in the heart of Greater Accra.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button onClick={() => setBookOpen(true)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 28px', background: WF.cream, color: WF.black, border: 'none', borderRadius: 4, cursor: 'pointer' }}>Book a Site Visit</button>
            <a href="tel:+233244783099" style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 28px', background: 'transparent', color: WF.cream, border: `1px solid ${WF.cream}`, borderRadius: 4, textDecoration: 'none', cursor: 'pointer' }}>024 478 3099</a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="wf-section" style={{ background: WF.paper }}>
        <div className="wf-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 64, alignItems: 'center' }}>
            <div>
              <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>Built for Modern Living</span>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 600, color: WF.black, lineHeight: 1.1, marginBottom: 16 }}>The Phoenix Enclave</h2>
              <p style={{ fontSize: 15.5, color: 'rgba(7,3,3,0.55)', lineHeight: 1.85, marginBottom: 24 }}>
                The Phoenix Enclave is SMIC360's premier real estate offering — a thoughtfully designed mini gated community offering residential and commercial spaces built with modern architecture, premium finishes, and a focus on long-term value for homeowners and investors.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
                {features.map((f) => (
                  <div key={f.title} style={{ padding: 16, background: WF.white, borderRadius: 8, border: '1px solid rgba(7,3,3,0.08)' }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: WF.black, marginBottom: 4 }}>{f.title}</div>
                    <div style={{ fontSize: 12, color: 'rgba(7,3,3,0.55)', lineHeight: 1.6 }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ borderRadius: 8, overflow: 'hidden' }}>
              <Image width={1200} height={800} src={galleryImages[0].src} alt="Phoenix Enclave" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: WF.dark, padding: '56px 0' }}>
        <div className="wf-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 20, textAlign: 'center' }}>
            {[
              { num: String(galleryImages.length), suf: '', label: 'Gallery Photos', sub: 'Curated collection' },
              { num: '24', suf: '', label: 'Phase I Units', sub: 'Now complete' },
              { num: '24/7', suf: '', label: 'Gated Security', sub: 'Round the clock' },
              { num: 'Accra', suf: '', label: 'Prime Location', sub: 'Spintex Road' },
            ].map((s, i) => (
              <div key={i} style={{ padding: 16, borderRadius: 8, border: '1px solid rgba(226,220,207,0.09)', background: 'rgba(226,220,207,0.04)' }}>
                <div style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(24px,3vw,36px)', fontWeight: 600, color: WF.cream, lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(226,220,207,0.65)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: 8 }}>{s.label}</div>
                <div style={{ fontSize: 11, color: 'rgba(226,220,207,0.32)', marginTop: 4 }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Invest */}
      <section className="wf-section" style={{ background: WF.paper }}>
        <div className="wf-container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>The SMIC360 Difference</span>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 600, color: WF.black }}>Why Invest in The Phoenix Enclave</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {[
              { title: 'Gated & Secured Community', desc: '24/7 security, controlled access, and a peaceful neighbourhood for your family.' },
              { title: 'Modern Architecture', desc: 'Contemporary designs blending aesthetics with functionality and premium finishes.' },
              { title: 'Strategic Location', desc: 'Serene locality with convenient access to Accra\'s key commercial hubs and airport.' },
              { title: 'Strong Investment Returns', desc: 'High ROI potential in one of Ghana\'s fastest-growing real estate corridors.' },
            ].map((item) => (
              <div key={item.title} style={{ padding: 24, background: WF.white, borderRadius: 8, border: '1px solid rgba(7,3,3,0.08)' }}>
                <h3 style={{ fontFamily: "'Lora', serif", fontSize: 17, fontWeight: 600, color: WF.black, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: 'rgba(7,3,3,0.55)', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="wf-section" style={{ background: WF.white }}>
        <div className="wf-container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>Photo Gallery</span>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 600, color: WF.black }}>Explore Every Corner</h2>
          </div>
          {/* Tag filter */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 32 }}>
            {TAGS.map((t) => (
              <button key={t} onClick={() => setActiveTag(t)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.4px', padding: '8px 16px', borderRadius: 40, border: `2px solid ${activeTag === t ? 'transparent' : 'rgba(7,3,3,0.12)'}`, background: activeTag === t ? WF.black : 'transparent', color: activeTag === t ? WF.cream : WF.black, cursor: 'pointer', transition: 'all 0.22s' }}>
                {t} ({activeTag === t ? filtered.length : galleryImages.filter((g) => t === 'All' || g.tag === t).length})
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            {filtered.map((img, i) => (
              <div key={i} onClick={() => setLbIndex(galleryImages.indexOf(img))} style={{ borderRadius: 8, overflow: 'hidden', cursor: 'pointer', aspectRatio: '4/3', position: 'relative' }}>
                <Image width={1200} height={900} src={img.src} alt={img.caption} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.3s' }} onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)'; }} onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'; }} />
                {img.featured && <span style={{ position: 'absolute', top: 8, right: 8, background: WF.green, color: WF.black, fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Featured</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: WF.dark, padding: '80px 0' }}>
        <div className="wf-container" style={{ maxWidth: '48rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3.5vw,2.5rem)', fontWeight: 600, color: WF.cream, lineHeight: 1.1, marginBottom: 16 }}>
            Seen enough? Let's get you <em style={{ fontStyle: 'italic', color: WF.green }}>a unit</em>
          </h2>
          <p style={{ color: 'rgba(226,220,207,0.55)', fontSize: 15, marginBottom: 28, lineHeight: 1.7 }}>
            Limited units available in Phase II. Book a private site visit or call our team today.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setBookOpen(true)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: WF.cream, color: WF.black, border: 'none', borderRadius: 4, cursor: 'pointer' }}>Book A Site Visit</button>
            <a href="tel:+233244783099" style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: 'transparent', color: WF.cream, border: `1px solid ${WF.cream}`, borderRadius: 4, textDecoration: 'none', cursor: 'pointer' }}>024 478 3099</a>
          </div>
        </div>
      </section>

      <Footer onBookClick={() => setBookOpen(true)} />
      <ChatPanel />
    </div>
  );
}
