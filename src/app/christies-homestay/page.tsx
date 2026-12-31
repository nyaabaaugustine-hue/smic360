'use client';

import React, { useState, useEffect, useRef } from 'react';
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

/* ── Images ── */
const images = [
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742699/1_1_csmex3.jpg', alt: "Christie's Homestay — Living Area" },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742700/1_2_nciwfs.jpg', alt: "Christie's Homestay — Bedroom" },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742700/1_4_qkl1ss.jpg', alt: "Christie's Homestay — Kitchen" },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742700/1_3_joxw7a.jpg', alt: "Christie's Homestay — Dining Area" },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742700/1_6_wrnqmu.jpg', alt: "Christie's Homestay — Bathroom" },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742701/1_8_snv3sb.jpg', alt: "Christie's Homestay — Balcony" },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742701/1_5_ckfuae.jpg', alt: "Christie's Homestay — Master Bedroom" },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742702/1_7_bncntq.jpg', alt: "Christie's Homestay — Exterior" },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742702/1_10_a6l5s3.jpg', alt: "Christie's Homestay — Pool Area" },
  { src: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742702/1_9_dipy6a.jpg', alt: "Christie's Homestay — Night View" },
];

const amenities = [
  { icon: '❄️', label: 'Air Conditioning' },
  { icon: '📶', label: 'High-Speed Wi-Fi' },
  { icon: '🍳', label: 'Fully Equipped Kitchen' },
  { icon: '📺', label: 'Smart TV' },
  { icon: '🅿️', label: 'Free Parking' },
  { icon: '🔒', label: '24/7 Security' },
  { icon: '🛏️', label: 'Premium Bedding' },
  { icon: '✈️', label: 'Airport Transfers' },
  { icon: '🧹', label: 'Housekeeping' },
  { icon: '🏊', label: 'Swimming Pool' },
  { icon: '🌿', label: 'Outdoor Space' },
  { icon: '⚡', label: 'Backup Generator' },
];

const faqs = [
  { q: 'What is included in the rental?', a: 'All units are fully furnished with air conditioning, high-speed Wi-Fi, a fully equipped kitchen, smart TV, premium bedding, and access to the swimming pool. Housekeeping is available on request.' },
  { q: 'How do I book a stay?', a: 'You can book directly through our website inquiry form, via WhatsApp at 024 478 3099, or by calling 020 881 2164. Our team will confirm availability and send you a booking confirmation.' },
  { q: 'What are the check-in and check-out times?', a: 'Check-in is from 2:00 PM and check-out is by 11:00 AM. Early check-in and late check-out can be arranged subject to availability.' },
  { q: 'Is airport pickup available?', a: 'Yes, airport transfers from Kotoka International Airport can be arranged. The homestay is approximately 25 minutes from the airport.' },
  { q: 'What is your cancellation policy?', a: 'Cancellations made more than 48 hours before check-in receive a full refund. Cancellations within 48 hours are subject to a one-night charge.' },
  { q: "Is Christie's Homestay suitable for families?", a: 'Absolutely. We accommodate families, solo travellers, couples, and corporate guests. The space comfortably fits up to 6 guests. Additional arrangements like extra beds or baby cots can be made on request.' },
];

/* ── Lightbox ── */
function Lightbox({ imgs, index, onClose }: { imgs: typeof images; index: number; onClose: () => void }) {
  const [cur, setCur] = useState(index);
  const [mounted, setMounted] = useState(false);
  const imgsRef = useRef(imgs);
  const onCloseRef = useRef(onClose);
  useEffect(() => { imgsRef.current = imgs; }, [imgs]);
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const list = imgsRef.current;
      if (e.key === 'Escape') onCloseRef.current();
      if (e.key === 'ArrowRight') setCur((c) => (c + 1) % list.length);
      if (e.key === 'ArrowLeft') setCur((c) => (c - 1 + list.length) % list.length);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(7,3,3,0.97)', zIndex: 999999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <button onClick={onClose} type="button" style={{ position: 'absolute', top: 18, right: 18, background: 'rgba(226,220,207,0.1)', border: '1px solid rgba(226,220,207,0.2)', color: WF.cream, width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, zIndex: 2 }}>✕</button>
      <button onClick={(e) => { e.stopPropagation(); setCur((c) => (c - 1 + imgs.length) % imgs.length); }} type="button" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', background: 'rgba(226,220,207,0.1)', border: '1px solid rgba(226,220,207,0.2)', color: WF.cream, width: 44, height: 44, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, zIndex: 2 }}>‹</button>
      <button onClick={(e) => { e.stopPropagation(); setCur((c) => (c + 1) % imgs.length); }} type="button" style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'rgba(226,220,207,0.1)', border: '1px solid rgba(226,220,207,0.2)', color: WF.cream, width: 44, height: 44, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, zIndex: 2 }}>›</button>
      <Image width={1200} height={800} src={imgs[cur].src} alt={imgs[cur].alt} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 8, boxShadow: '0 32px 80px rgba(0,0,0,0.6)' }} />
      <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', background: 'rgba(226,220,207,0.1)', backdropFilter: 'blur(8px)', border: '1px solid rgba(226,220,207,0.15)', color: WF.cream, padding: '6px 18px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>{cur + 1} / {imgs.length}</div>
    </div>,
    document.body
  );
}

/* ── Inquiry Modal ── */
function InquiryModal({ onClose }: { onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');

  useEffect(() => {
    setMounted(true);
    const w = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.paddingRight = w + 'px';
    return () => { document.documentElement.style.overflow = ''; document.documentElement.style.paddingRight = ''; };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/forms.php', { method: 'POST', body: new FormData(e.currentTarget as HTMLFormElement), headers: { Accept: 'application/json' } });
      if (res.ok) setDone(true);
    } catch {}
    setLoading(false);
  };

  if (!mounted) return null;

  const inputStyle = { width: '100%', padding: '12px 14px', borderRadius: 4, border: `1px solid rgba(7,3,3,0.15)`, background: WF.paper, color: WF.black, fontSize: 14, outline: 'none', fontFamily: "'Inter', sans-serif" };
  const labelStyle = { display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' as const, color: 'rgba(7,3,3,0.55)', marginBottom: 6 };

  return createPortal(
    <div onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} style={{ position: 'fixed', inset: 0, background: 'rgba(7,3,3,0.9)', backdropFilter: 'blur(4px)', zIndex: 999999, overflowY: 'auto', padding: '40px 20px', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: WF.paper, width: '100%', maxWidth: 540, borderRadius: 8, overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,0.4)', borderTop: `4px solid ${WF.green}`, margin: 'auto' }}>
        {!done ? (
          <>
            <div style={{ padding: '28px 32px 20px', borderBottom: '1px solid rgba(226,220,207,0.15)' }}>
              <button type="button" onClick={onClose} aria-label="Close booking form" style={{ position: 'absolute', top: 16, right: 16, width: 32, height: 32, borderRadius: '50%', background: 'rgba(7,3,3,0.06)', border: 'none', color: WF.black, fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: 22, fontWeight: 600, color: WF.black, marginBottom: 4 }}>Book Your Stay</h2>
              <p style={{ fontSize: 13, color: 'rgba(7,3,3,0.55)' }}>Christie's Homestay — Accra, Ghana</p>
            </div>
            <form onSubmit={handleSubmit} style={{ padding: '24px 32px 32px' }}>
              <input type="hidden" name="_form" value="homestay" />
              <input type="hidden" name="property" value="Christie's Homestay" />
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 14 }}>
                <div><label style={labelStyle}>Check-in Date</label><input type="date" name="checkin" value={checkin} onChange={(e) => setCheckin(e.target.value)} required min={new Date().toISOString().split('T')[0]} style={inputStyle} /></div>
                <div><label style={labelStyle}>Check-out Date</label><input type="date" name="checkout" value={checkout} onChange={(e) => setCheckout(e.target.value)} required min={checkin || new Date().toISOString().split('T')[0]} style={inputStyle} /></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 14 }}>
                <div><label style={labelStyle}>Full Name *</label><input type="text" name="name" placeholder="Your full name" required style={inputStyle} /></div>
                <div><label style={labelStyle}>Guests</label><select name="guests" style={inputStyle}>{[1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}</select></div>
              </div>
              <div style={{ marginBottom: 14 }}><label style={labelStyle}>Phone / WhatsApp *</label><input type="tel" name="phone" placeholder="024 XXX XXXX" required style={inputStyle} /></div>
              <div style={{ marginBottom: 14 }}><label style={labelStyle}>Email</label><input type="email" name="email" placeholder="your@email.com" style={inputStyle} /></div>
              <div style={{ marginBottom: 18 }}><label style={labelStyle}>Special Requests</label><textarea name="message" placeholder="Airport pickup, specific room type, dietary needs…" rows={3} style={{ ...inputStyle, resize: 'vertical' }} /></div>
              <button type="submit" disabled={loading} style={{ width: '100%', padding: '13px 24px', background: WF.black, color: WF.cream, border: 'none', borderRadius: 4, fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Sending…' : 'Send Inquiry →'}
              </button>
              <p style={{ fontSize: 12, color: 'rgba(7,3,3,0.6)', lineHeight: 1.6, marginTop: 12 }}>
                We use these details only to respond to your stay enquiry. See our <a href="/privacy" style={{ color: WF.black, textDecoration: 'underline' }}>Privacy Policy</a>.
              </p>
            </form>
          </>
        ) : (
          <div style={{ padding: '60px 32px', textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: 22, fontWeight: 600, color: WF.black, marginBottom: 8 }}>Inquiry Sent!</h2>
            <p style={{ color: 'rgba(7,3,3,0.55)', marginBottom: 24 }}>Our team will get back to you within 2 business hours.</p>
            <button onClick={onClose} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '12px 24px', background: WF.black, color: WF.cream, border: 'none', borderRadius: 4, cursor: 'pointer' }}>Close</button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

/* ── FAQ Accordion ── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid rgba(226,220,207,0.15)' }}>
      <button onClick={() => setOpen(!open)} style={{ width: '100%', padding: '18px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: "'Lora', serif", fontSize: 16, fontWeight: 600, color: WF.black }}>
        {q}
        <span style={{ fontSize: 20, color: WF.green, transition: 'transform 0.2s', transform: open ? 'rotate(45deg)' : 'none', flexShrink: 0, marginLeft: 16 }}>+</span>
      </button>
      {open && <p style={{ fontSize: 14, color: 'rgba(7,3,3,0.55)', lineHeight: 1.8, paddingBottom: 18, marginTop: -4 }}>{a}</p>}
    </div>
  );
}

export default function ChristiesHomestayPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [lbIndex, setLbIndex] = useState<number | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="wf-page">
      <ScrollReveal />
      <Navbar onBookClick={() => setBookOpen(true)} />
      <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'LodgingBusiness', name: "Christie's Homestay", address: { '@type': 'PostalAddress', streetAddress: 'Spintex Road', addressLocality: 'Accra', addressCountry: 'GH' }, priceRange: '$120/night' }) }} />
      {inquiryOpen && <InquiryModal onClose={() => setInquiryOpen(false)} />}
      {lbIndex !== null && <Lightbox imgs={images} index={lbIndex} onClose={() => setLbIndex(null)} />}

      {/* Hero */}
      <section style={{ position: 'relative', height: '70vh', minHeight: 480, overflow: 'hidden' }}>
        <Image width={1600} height={900} src={clImg(images[0].src, 1400)} alt="Christie's Homestay" priority style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(7,3,3,0.3) 0%, rgba(7,3,3,0.85) 100%)' }} />
        <div className="wf-container" style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: 48 }}>
          <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>Premium Short-Stay Rentals · Accra, Ghana</span>
          <h1 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: 600, color: WF.cream, lineHeight: 1.05, marginBottom: 16 }}>Christie's Homestay</h1>
          <p style={{ color: 'rgba(226,220,207,0.72)', fontSize: '1.125rem', lineHeight: 1.7, maxWidth: '34rem', marginBottom: 24 }}>
            A beautifully furnished luxury apartment in the heart of Accra — perfect for business travellers, families, and holidaymakers seeking a home away from home.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
            {['3 Bedrooms', 'Up to 6 Guests', 'Free Wi-Fi', 'Air Conditioning', 'Secure Gated', 'Airport Transfers'].map((f) => (
              <span key={f} style={{ fontSize: 11, fontWeight: 600, padding: '5px 12px', borderRadius: 20, background: 'rgba(226,220,207,0.1)', border: '1px solid rgba(226,220,207,0.2)', color: WF.cream }}>{f}</span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button onClick={() => setInquiryOpen(true)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 28px', background: WF.cream, color: WF.black, border: 'none', borderRadius: 4, cursor: 'pointer' }}>Book Your Stay</button>
            <a href="https://wa.me/233203361155?text=Hi%20SMIC360%2C%20I%20would%20like%20to%20enquire." style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 28px', background: 'transparent', color: WF.cream, border: `1px solid ${WF.cream}`, borderRadius: 4, textDecoration: 'none', cursor: 'pointer' }}>WhatsApp Us</a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="wf-section" style={{ background: WF.paper }}>
        <div className="wf-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 64, alignItems: 'center' }}>
            <div>
              <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>Luxury Living Made Affordable</span>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 600, color: WF.black, lineHeight: 1.1, marginBottom: 16 }}>Your Home in Accra</h2>
              <p style={{ fontSize: 15.5, color: 'rgba(7,3,3,0.55)', lineHeight: 1.85, marginBottom: 24 }}>
                Christie's Homestay is a premium fully-furnished short-stay rental managed by SMIC360 Limited, located in a serene and secured gated compound on Spintex Road, Accra. Designed for the modern traveller, every detail has been carefully curated — from the high-quality furnishings to the thoughtful amenities that make your stay comfortable and memorable.
              </p>
              <p style={{ fontSize: 15.5, color: 'rgba(7,3,3,0.55)', lineHeight: 1.85, marginBottom: 24 }}>
                All units are fully air-conditioned, equipped with a complete kitchen, high-speed Wi-Fi, and smart TV. Housekeeping is available on request, and our team is available 24/7 to ensure your stay is seamless.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
                {[{ label: 'Location', val: 'Spintex Road, Accra' }, { label: 'Bedrooms', val: '3' }, { label: 'Guests', val: 'Up to 6' }, { label: 'Bathrooms', val: '3' }, { label: 'Rating', val: '5-Star' }, { label: 'Airport', val: '25 min' }].map((m) => (
                  <div key={m.label} style={{ padding: 12, background: WF.white, borderRadius: 8, border: '1px solid rgba(7,3,3,0.08)', textAlign: 'center' }}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'rgba(7,3,3,0.45)', marginBottom: 4 }}>{m.label}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: WF.black }}>{m.val}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ borderRadius: 8, overflow: 'hidden' }}>
              <Image width={1200} height={800} src={images[1].src} alt="Christie's Homestay bedroom" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Property Details */}
      <section className="wf-section" style={{ background: WF.white }}>
        <div className="wf-container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>Property Details</span>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 600, color: WF.black }}>Everything You Need</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24, marginBottom: 48 }}>
            {[
              { label: 'Starting From', val: '$120/night' },
              { label: 'Location', val: 'Spintex Road, Accra' },
              { label: 'Guests', val: 'Up to 6' },
              { label: 'Bedrooms', val: '3' },
              { label: 'Bathrooms', val: '3' },
              { label: 'Rating', val: '5-Star Experience' },
            ].map((m) => (
              <div key={m.label} style={{ padding: 20, background: WF.paper, borderRadius: 8, border: '1px solid rgba(7,3,3,0.08)', textAlign: 'center' }}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'rgba(7,3,3,0.45)', marginBottom: 6 }}>{m.label}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: WF.black }}>{m.val}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <button onClick={() => setInquiryOpen(true)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: WF.black, color: WF.cream, border: 'none', borderRadius: 4, cursor: 'pointer', marginRight: 14 }}>Check Availability</button>
            <a href="https://wa.me/233203361155?text=Hi%20SMIC360%2C%20I%20would%20like%20to%20enquire." style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: 'transparent', color: WF.black, border: `1px solid ${WF.black}`, borderRadius: 4, textDecoration: 'none', cursor: 'pointer' }}>WhatsApp for Instant Reply</a>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="wf-section" style={{ background: WF.paper }}>
        <div className="wf-container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>Amenities</span>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 600, color: WF.black }}>Everything You Need</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
            {amenities.map((a) => (
              <div key={a.label} style={{ padding: 20, background: WF.white, borderRadius: 8, border: '1px solid rgba(7,3,3,0.08)', textAlign: 'center' }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{a.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: WF.black }}>{a.label}</div>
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
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            {images.map((img, i) => (
              <div key={i} onClick={() => setLbIndex(i)} style={{ borderRadius: 8, overflow: 'hidden', cursor: 'pointer', aspectRatio: '4/3', position: 'relative' }}>
                <Image width={1200} height={900} src={img.src} alt={img.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.3s' }} onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)'; }} onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'; }} />
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <button onClick={() => setLbIndex(0)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '12px 24px', background: 'transparent', color: WF.black, border: `1px solid ${WF.black}`, borderRadius: 4, cursor: 'pointer' }}>View Full Gallery →</button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="wf-section" style={{ background: WF.paper }}>
        <div className="wf-container" style={{ maxWidth: '48rem' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>FAQ</span>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 600, color: WF.black }}>Frequently Asked Questions</h2>
          </div>
          <div>{faqs.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} />)}</div>
        </div>
      </section>

      {/* Location */}
      <section className="wf-section" style={{ background: WF.white }}>
        <div className="wf-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 64, alignItems: 'center' }}>
            <div>
              <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>Prime Location</span>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.5rem)', fontWeight: 600, color: WF.black, lineHeight: 1.1, marginBottom: 16 }}>Spintex Road, Accra</h2>
              <p style={{ fontSize: 15.5, color: 'rgba(7,3,3,0.55)', lineHeight: 1.85, marginBottom: 24 }}>
                Christie's Homestay sits on the popular Spintex Road corridor — one of Accra's most accessible, well-developed, and convenient residential areas, just minutes from the city's key commercial hubs.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
                {[{ label: 'Address', val: 'Spintex Road, Accra, Ghana' }, { label: 'From Airport', val: '~25 minutes (Kotoka Int\'l)' }, { label: 'Nearby', val: 'Malls, Restaurants, Hospitals, Beach' }].map((m) => (
                  <div key={m.label} style={{ display: 'flex', gap: 12, fontSize: 14 }}>
                    <span style={{ fontWeight: 700, color: WF.black, minWidth: 100 }}>{m.label}:</span>
                    <span style={{ color: 'rgba(7,3,3,0.55)' }}>{m.val}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <button onClick={() => setInquiryOpen(true)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 28px', background: WF.black, color: WF.cream, border: 'none', borderRadius: 4, cursor: 'pointer' }}>Book Now</button>
                <a href="https://maps.google.com/?q=Spintex+Road+Accra+Ghana" style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 28px', background: 'transparent', color: WF.black, border: `1px solid ${WF.black}`, borderRadius: 4, textDecoration: 'none', cursor: 'pointer' }}>Get Directions</a>
              </div>
            </div>
            <div style={{ position: 'relative', width: '100%', minHeight: 320, borderRadius: 8, overflow: 'hidden', background: WF.paper, border: '1px solid rgba(7,3,3,0.08)' }}>
              {showMap ? (
                <iframe
                  title="Map of Christie's Homestay, Spintex Road, Accra"
                  src="https://www.google.com/maps?q=Christie%27s+Homestay+Spintex+Road+Accra+Ghana&output=embed"
                  width="100%"
                  height="320"
                  style={{ border: 0, display: 'block', width: '100%', height: 320 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setShowMap(true)}
                  style={{ width: '100%', height: 320, border: 0, cursor: 'pointer', background: WF.paper, color: WF.black, fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px' }}
                >
                  Load Google Map
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: WF.dark, padding: '80px 0' }}>
        <div className="wf-container" style={{ maxWidth: '48rem', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3.5vw,2.5rem)', fontWeight: 600, color: WF.cream, lineHeight: 1.1, marginBottom: 16 }}>
            Your Home in Accra <em style={{ fontStyle: 'italic', color: WF.green }}>Awaits You</em>
          </h2>
          <p style={{ color: 'rgba(226,220,207,0.55)', fontSize: 15, marginBottom: 28, lineHeight: 1.7 }}>
            Whether you are visiting for a weekend or an extended stay — Christie's Homestay gives you the comfort, privacy, and service you deserve.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setInquiryOpen(true)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: WF.cream, color: WF.black, border: 'none', borderRadius: 4, cursor: 'pointer' }}>Book Your Stay</button>
            <a href="https://wa.me/233203361155?text=Hi%20SMIC360%2C%20I%20would%20like%20to%20enquire." style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: 'transparent', color: WF.cream, border: `1px solid ${WF.cream}`, borderRadius: 4, textDecoration: 'none', cursor: 'pointer' }}>WhatsApp for Availability</a>
          </div>
          <p style={{ marginTop: 16, fontSize: 12, color: 'rgba(226,220,207,0.35)' }}>Or call: 024 478 3099 · +233 30 292 5478</p>
        </div>
      </section>

      <Footer onBookClick={() => setBookOpen(true)} />
      <ChatPanel />
    </div>
  );
}
