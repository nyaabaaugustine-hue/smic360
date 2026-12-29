'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';

const WF = { black: '#070303', dark: '#0e0b0a', cream: '#e2dccf', paper: '#fdfaf8', sand: '#eae5e1', white: '#ffffff', green: '#4ce0a7' };

const images = [
  'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742699/1_1_csmex3.jpg',
  'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742700/1_2_nciwfs.jpg',
  'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742700/1_3_joxw7a.jpg',
];

export default function OleagasNestPage() {
  const [bookOpen, setBookOpen] = useState(false);

  return (
    <div className="wf-page">
      <ScrollReveal />
      <Navbar onBookClick={() => setBookOpen(true)} />
      <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

      <section className="wf-hero">
        <div className="wf-container">
          <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: '1.5rem' }}>Furnished Apartments · Tseado</span>
          <h1>Oleaga's <em style={{ fontStyle: 'italic', color: WF.cream }}>Nest</em></h1>
          <p>A comfortable, fully furnished apartment in Tseado — ideal for short and extended stays, with the privacy and convenience of a home.</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <button onClick={() => setBookOpen(true)} className="wf-btn wf-btn-primary">Book a Stay</button>
            <Link href="/christies-homestay" className="wf-btn wf-btn-secondary">See Christie's Homestay</Link>
          </div>
        </div>
      </section>

      <section className="wf-section" style={{ background: WF.paper }}>
        <div className="wf-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 64, alignItems: 'center' }}>
            <div>
              <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: '1rem' }}>Your Home in Tseado</span>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 600, color: WF.black, marginBottom: 16 }}>Oleaga's Nest</h2>
              <p style={{ fontSize: 15.5, color: 'rgba(7,3,3,0.55)', lineHeight: 1.85, marginBottom: 16 }}>
                Oleaga's Nest is a fully furnished serviced apartment managed by SMIC360 Limited, located in Tseado. Designed for travellers and professionals who want the comfort of home with hotel-like convenience, every unit is equipped with modern amenities, reliable utilities, and round-the-clock support.
              </p>
              <p style={{ fontSize: 15.5, color: 'rgba(7,3,3,0.55)', lineHeight: 1.85, marginBottom: 24 }}>
                Whether you are visiting for a few days or settling in for a longer stay, Oleaga's Nest offers flexible terms, secure parking, and a peaceful neighbourhood.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
                {[{ label: 'Location', val: 'Tseado' }, { label: 'Type', val: 'Furnished Apt.' }, { label: 'Status', val: 'Available' }, { label: 'Managed by', val: 'SMIC360' }].map((m) => (
                  <div key={m.label} style={{ padding: 12, background: WF.white, borderRadius: 8, border: '1px solid rgba(7,3,3,0.08)', textAlign: 'center' }}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'rgba(7,3,3,0.45)', marginBottom: 4 }}>{m.label}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: WF.black }}>{m.val}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ borderRadius: 8, overflow: 'hidden' }}>
              <Image src={images[0]} alt="Oleaga's Nest" width={1200} height={800} style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="wf-section" style={{ background: WF.white }}>
        <div className="wf-container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>Amenities</span>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 600, color: WF.black }}>Everything You Need</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
            {['Air Conditioning', 'High-Speed Wi-Fi', 'Fully Equipped Kitchen', 'Smart TV', 'Free Parking', '24/7 Security', 'Premium Bedding', 'Housekeeping'].map((a) => (
              <div key={a} style={{ padding: 20, background: WF.paper, borderRadius: 8, border: '1px solid rgba(7,3,3,0.08)', textAlign: 'center' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: WF.black }}>{a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wf-section" style={{ background: WF.paper }}>
        <div className="wf-container">
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>Gallery</span>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 600, color: WF.black }}>Explore the Space</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            {images.map((src, i) => (
              <div key={i} style={{ borderRadius: 8, overflow: 'hidden', aspectRatio: '4/3' }}>
                <Image src={src} alt={`Oleaga's Nest ${i + 1}`} width={1200} height={900} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: WF.dark, padding: '6rem 0', textAlign: 'center' }}>
        <div className="wf-container" style={{ maxWidth: '48rem' }}>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3.5vw,2.5rem)', fontWeight: 600, color: WF.cream, marginBottom: 16 }}>Ready to stay at Oleaga's Nest?</h2>
          <p style={{ color: 'rgba(226,220,207,0.55)', fontSize: 15, marginBottom: 28, lineHeight: 1.7 }}>Contact our team for availability, rates, and booking details.</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setBookOpen(true)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: WF.cream, color: WF.black, border: 'none', borderRadius: 4, cursor: 'pointer' }}>Book a Stay</button>
            <a href="https://wa.me/233203361155?text=Hi%20SMIC360%2C%20I%20would%20like%20to%20enquire%20about%20Oleaga%27s%20Nest." style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: 'transparent', color: WF.cream, border: `1px solid ${WF.cream}`, borderRadius: 4, textDecoration: 'none', cursor: 'pointer' }}>WhatsApp Us</a>
          </div>
        </div>
      </section>

      <Footer onBookClick={() => setBookOpen(true)} />
      <ChatPanel />
    </div>
  );
}
