'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { clImg } from '@/components/ui/cloudinary';
import { submitForm } from '@/lib/forms';
import { trackLead } from '@/lib/analytics';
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
      <button onClick={onClose} type="button" aria-label="Close gallery" style={{ position: 'absolute', top: 18, right: 18, background: 'rgba(226,220,207,0.1)', border: '1px solid rgba(226,220,207,0.2)', color: WF.cream, width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, zIndex: 2 }}>✕</button>
      <button onClick={(e) => { e.stopPropagation(); setCur((c) => (c - 1 + imgs.length) % imgs.length); }} type="button" aria-label="Previous image" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', background: 'rgba(226,220,207,0.1)', border: '1px solid rgba(226,220,207,0.2)', color: WF.cream, width: 44, height: 44, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, zIndex: 2 }}>‹</button>
      <button onClick={(e) => { e.stopPropagation(); setCur((c) => (c + 1) % imgs.length); }} type="button" aria-label="Next image" style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'rgba(226,220,207,0.1)', border: '1px solid rgba(226,220,207,0.2)', color: WF.cream, width: 44, height: 44, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, zIndex: 2 }}>›</button>
      <Image width={1200} height={800} src={imgs[cur].src} alt={imgs[cur].alt} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain', borderRadius: 8, boxShadow: '0 32px 80px rgba(0,0,0,0.6)' }} />
      <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', background: 'rgba(226,220,207,0.1)', backdropFilter: 'blur(8px)', border: '1px solid rgba(226,220,207,0.15)', color: WF.cream, padding: '6px 18px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>{cur + 1} / {imgs.length}</div>
    </div>,
    document.body
  );
}

/* ── Inquiry Modal ── */
function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function InquiryModal({ onClose }: { onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const cardRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    setMounted(true);
    const prev = document.activeElement as HTMLElement | null;
    const w = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.paddingRight = w + 'px';
    const focusTimer = setTimeout(() => cardRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab') {
        const root = cardRef.current;
        if (!root) return;
        const list = Array.from(
          root.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled])'
          )
        ).filter((el) => el.offsetParent !== null);
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === root)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      document.documentElement.style.paddingRight = '';
      prev?.focus?.();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const fd = new FormData(e.currentTarget);
    if (!checkin || !checkout) {
      setError('Pick your check-in and check-out dates.');
      return;
    }
    if (checkout <= checkin) {
      setError('Check-out must be after check-in.');
      return;
    }
    setLoading(true);
    try {
      const result = await submitForm('homestay', fd);
      if (result.ok) {
        setDone(true);
        trackLead('homestay_inquiry', { checkin, checkout });
      } else {
        setError('Could not send your inquiry. Please try again or WhatsApp us at 024 478 3099.');
      }
    } catch {
      setError('Could not send your inquiry. Check your connection and try again, or WhatsApp us at 024 478 3099.');
    }
    setLoading(false);
  };

  if (!mounted) return null;

  const today = localToday();
  const minCheckout = checkin ? addDays(checkin, 1) : today;

  return createPortal(
    <div
      className="inq-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inq-title"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <style>{`
        .inq-overlay {
          position: fixed; inset: 0; z-index: 2147483647;
          background: rgba(7,3,3,0.84);
          -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
          display: flex; align-items: flex-start; justify-content: center;
          padding: 24px 16px; overflow-y: auto;
          font-family: 'Inter', sans-serif;
        }
        .inq-card {
          position: relative; width: 100%; max-width: 560px; margin: auto;
          background: #fdfaf8; color: #070303;
          border-radius: 20px; overflow: hidden;
          box-shadow: 0 32px 90px rgba(0,0,0,0.5);
          outline: none;
          animation: inqIn 0.4s cubic-bezier(0.16,1,0.3,1) both;
        }
        @keyframes inqIn { from { opacity: 0; transform: translateY(24px) scale(0.97); } to { opacity: 1; transform: none; } }
        .inq-head {
          position: relative; background: #0e0b0a; color: #e2dccf;
          padding: 30px 34px 24px; border-bottom: 3px solid #4ce0a7;
        }
        .inq-eyebrow {
          display: block; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600;
          letter-spacing: 1.6px; text-transform: uppercase; color: #4ce0a7; margin-bottom: 10px;
        }
        .inq-title {
          font-family: 'Lora', serif; font-size: clamp(1.6rem, 3vw, 2rem); font-weight: 600;
          line-height: 1.15; color: #e2dccf; margin: 0; padding-right: 44px;
        }
        .inq-sub {
          font-size: 0.9rem; line-height: 1.65; color: rgba(226,220,207,0.68);
          margin: 10px 0 0; max-width: 44ch;
        }
        .inq-close {
          position: absolute; top: 20px; right: 20px;
          width: 38px; height: 38px; border-radius: 50%;
          background: rgba(226,220,207,0.08); border: 1px solid rgba(226,220,207,0.22);
          color: #e2dccf; display: flex; align-items: center; justify-content: center;
          cursor: pointer; font-size: 15px; line-height: 1;
          transition: background 0.2s, transform 0.2s;
        }
        .inq-close:hover { background: rgba(226,220,207,0.18); transform: rotate(90deg); }
        .inq-body { padding: 26px 34px 30px; }
        .inq-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .inq-group { display: flex; flex-direction: column; gap: 6px; margin: 0 0 16px; min-width: 0; }
        .inq-label {
          font-family: 'Geist', sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: 1.2px; text-transform: uppercase; color: rgba(7,3,3,0.62);
        }
        .inq-input {
          width: 100%; box-sizing: border-box; padding: 12px 14px; border-radius: 10px;
          border: 1px solid rgba(7,3,3,0.14); background: #fff; color: #070303;
          font-family: 'Inter', sans-serif; font-size: 0.95rem; outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .inq-input::placeholder { color: rgba(7,3,3,0.35); }
        .inq-input:focus { border-color: #070303; box-shadow: 0 0 0 3px rgba(76,224,167,0.45); }
        textarea.inq-input { resize: vertical; min-height: 92px; }
        .inq-error {
          font-size: 13px; line-height: 1.5; color: #912018;
          background: #fef0ee; border: 1px solid #f7c7c0;
          border-radius: 10px; padding: 10px 14px; margin: 0 0 14px;
        }
        .inq-submit {
          width: 100%; display: flex; align-items: center; justify-content: center; gap: 10px;
          padding: 15px 22px; border: 0; border-radius: 10px;
          background: #4ce0a7; color: #070303;
          font-family: 'IBM Plex Mono', monospace; font-size: 13px; font-weight: 600; letter-spacing: 0.4px;
          cursor: pointer; transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
        }
        .inq-submit:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 12px 26px rgba(76,224,167,0.35); }
        .inq-submit:disabled { opacity: 0.65; cursor: not-allowed; }
        .inq-privacy { text-align: center; font-size: 12px; line-height: 1.6; color: rgba(7,3,3,0.55); margin: 12px 0 0; }
        .inq-privacy a { color: #070303; text-decoration: underline; }
        .inq-close:focus-visible, .inq-submit:focus-visible, .inq-btn:focus-visible { outline: 2px solid #4ce0a7; outline-offset: 2px; }
        .inq-success { padding: 48px 34px 40px; text-align: center; }
        .inq-success-icon {
          width: 64px; height: 64px; margin: 0 auto 20px; border-radius: 50%;
          background: #070303; color: #4ce0a7;
          display: flex; align-items: center; justify-content: center; font-size: 26px;
        }
        .inq-success .inq-title { padding-right: 0; color: #070303; margin-bottom: 12px; }
        .inq-success p { color: rgba(7,3,3,0.65); font-size: 0.95rem; line-height: 1.7; max-width: 40ch; margin: 0 auto; }
        .inq-success-btns { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 26px; }
        .inq-btn {
          display: inline-flex; align-items: center; justify-content: center;
          font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; font-weight: 600; letter-spacing: 0.4px;
          padding: 12px 22px; border-radius: 8px; text-decoration: none; cursor: pointer;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
        }
        .inq-btn-primary { background: #070303; color: #e2dccf; border: 1px solid #070303; }
        .inq-btn-primary:hover { background: #0e0b0a; transform: translateY(-1px); }
        .inq-btn-ghost { background: transparent; color: #070303; border: 1px solid rgba(7,3,3,0.22); }
        .inq-btn-ghost:hover { border-color: #070303; background: rgba(7,3,3,0.04); }
        @media (max-width: 560px) {
          .inq-head { padding: 24px 20px 20px; }
          .inq-body { padding: 22px 20px 24px; }
          .inq-row { grid-template-columns: 1fr; gap: 0; }
          .inq-success { padding: 40px 20px 32px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .inq-card { animation: none; }
          .inq-close, .inq-submit, .inq-btn { transition: none; }
        }
      `}</style>
      <div
        className="inq-card"
        ref={cardRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {!done ? (
          <>
            <div className="inq-head">
              <button type="button" className="inq-close" onClick={onClose} aria-label="Close">✕</button>
              <span className="inq-eyebrow">Christie&apos;s Homestay</span>
              <h2 className="inq-title" id="inq-title">Book Your Stay</h2>
              <p className="inq-sub">Accra, Ghana — tell us your dates and we will confirm availability within 2 business hours.</p>
            </div>
            <form className="inq-body" onSubmit={handleSubmit}>
              <input type="hidden" name="_form" value="homestay" />
              <input type="hidden" name="property" value="Christie's Homestay" />
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
              <div className="inq-row">
                <div className="inq-group">
                  <label className="inq-label" htmlFor="inq-checkin">Check-in Date *</label>
                  <input className="inq-input" id="inq-checkin" type="date" name="checkin" value={checkin} onChange={(e) => { setCheckin(e.target.value); setError(''); }} required min={today} />
                </div>
                <div className="inq-group">
                  <label className="inq-label" htmlFor="inq-checkout">Check-out Date *</label>
                  <input className="inq-input" id="inq-checkout" type="date" name="checkout" value={checkout} onChange={(e) => { setCheckout(e.target.value); setError(''); }} required min={minCheckout} />
                </div>
              </div>
              <div className="inq-row">
                <div className="inq-group">
                  <label className="inq-label" htmlFor="inq-name">Full Name *</label>
                  <input className="inq-input" id="inq-name" type="text" name="name" placeholder="Your full name" required autoComplete="name" />
                </div>
                <div className="inq-group">
                  <label className="inq-label" htmlFor="inq-guests">Guests</label>
                  <select className="inq-input" id="inq-guests" name="guests">
                    {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                  </select>
                </div>
              </div>
              <div className="inq-row">
                <div className="inq-group">
                  <label className="inq-label" htmlFor="inq-phone">Phone / WhatsApp *</label>
                  <input className="inq-input" id="inq-phone" type="tel" name="phone" placeholder="024 XXX XXXX" required autoComplete="tel" inputMode="tel" />
                </div>
                <div className="inq-group">
                  <label className="inq-label" htmlFor="inq-email">Email</label>
                  <input className="inq-input" id="inq-email" type="email" name="email" placeholder="your@email.com" autoComplete="email" inputMode="email" />
                </div>
              </div>
              <div className="inq-group">
                <label className="inq-label" htmlFor="inq-message">Special Requests</label>
                <textarea className="inq-input" id="inq-message" name="message" placeholder="Airport pickup, arrival time, dietary needs…" rows={3} />
              </div>
              {error && <p className="inq-error" role="alert">{error}</p>}
              <button type="submit" className="inq-submit" disabled={loading}>
                {loading ? 'Sending…' : 'Send Inquiry →'}
              </button>
              <p className="inq-privacy">
                We use these details only to respond to your stay enquiry. See our <a href="/privacy">Privacy Policy</a>.
              </p>
            </form>
          </>
        ) : (
          <div className="inq-success" role="status">
            <div className="inq-success-icon" aria-hidden="true">✓</div>
            <h2 className="inq-title" id="inq-title">Inquiry Sent</h2>
            <p>Our team will get back to you within 2 business hours.</p>
            <div className="inq-success-btns">
              <button type="button" className="inq-btn inq-btn-primary" onClick={onClose}>Close</button>
              <a
                className="inq-btn inq-btn-ghost"
                href="https://wa.me/233244783099?text=Hi%2C%20I%20just%20sent%20a%20stay%20enquiry%20for%20Christie%27s%20Homestay."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
              <a href="tel:0244783099" className="inq-btn inq-btn-ghost">
                Call Us
              </a>
            </div>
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
            <a href="https://wa.me/233244783099?text=Hi%20SMIC360%2C%20I%20would%20like%20to%20enquire." style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 28px', background: 'transparent', color: WF.cream, border: `1px solid ${WF.cream}`, borderRadius: 4, textDecoration: 'none', cursor: 'pointer' }}>WhatsApp Us</a>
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
                {[{ label: 'Location', val: 'Spintex Road, Accra' }, { label: 'Bedrooms', val: '3' }, { label: 'Guests', val: 'Up to 6' }, { label: 'Bathrooms', val: '3' }, { label: 'Airport', val: '25 min' }].map((m) => (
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
            ].map((m) => (
              <div key={m.label} style={{ padding: 20, background: WF.paper, borderRadius: 8, border: '1px solid rgba(7,3,3,0.08)', textAlign: 'center' }}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'rgba(7,3,3,0.45)', marginBottom: 6 }}>{m.label}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: WF.black }}>{m.val}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <button onClick={() => setInquiryOpen(true)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: WF.black, color: WF.cream, border: 'none', borderRadius: 4, cursor: 'pointer', marginRight: 14 }}>Check Availability</button>
            <a href="https://wa.me/233244783099?text=Hi%20SMIC360%2C%20I%20would%20like%20to%20enquire." style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: 'transparent', color: WF.black, border: `1px solid ${WF.black}`, borderRadius: 4, textDecoration: 'none', cursor: 'pointer' }}>WhatsApp for Instant Reply</a>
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
            <a href="https://wa.me/233244783099?text=Hi%20SMIC360%2C%20I%20would%20like%20to%20enquire." style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '13px 30px', background: 'transparent', color: WF.cream, border: `1px solid ${WF.cream}`, borderRadius: 4, textDecoration: 'none', cursor: 'pointer' }}>WhatsApp for Availability</a>
          </div>
          <p style={{ marginTop: 16, fontSize: 12, color: 'rgba(226,220,207,0.35)' }}>Or call: 024 478 3099 · +233 30 292 5478</p>
        </div>
      </section>

      <Footer onBookClick={() => setBookOpen(true)} />
      <ChatPanel />
    </div>
  );
}
