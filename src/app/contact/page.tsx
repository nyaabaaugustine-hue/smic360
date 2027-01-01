'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';
import { trackLead } from '@/lib/analytics';
import { submitForm } from '@/lib/forms';
import { clImg } from '@/components/ui/cloudinary';
const WF = {
  black: '#070303',
  dark: '#0e0b0a',
  cream: '#e2dccf',
  paper: '#fdfaf8',
  sand: '#eae5e1',
  white: '#ffffff',
  green: '#4ce0a7',
};

/* ── Inline icons (stroke) ── */
const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const IconPin = () => (
  <svg {...iconProps}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const IconPhone = () => (
  <svg {...iconProps}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);
const IconMail = () => (
  <svg {...iconProps}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const IconClock = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
const IconArrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const IconArrowUpRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
const IconCheck = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const IconFacebook = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1Z" />
  </svg>
);
const IconInstagram = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const IconLinkedIn = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.5 8.5H3.8V20h2.7V8.5ZM5.15 4a1.55 1.55 0 1 0 0 3.1 1.55 1.55 0 0 0 0-3.1ZM20.2 13.4c0-3-1.6-4.9-4-4.9-1.4 0-2.3.8-2.8 1.6V8.5h-2.6V20h2.6v-6.2c0-1.3.6-2.2 1.8-2.2s1.7.9 1.7 2.2V20h2.7v-6.6h.6Z" />
  </svg>
);
const IconWhatsApp = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.6.8 2 .8 2.1.1.1.1.3 0 .5l-.4.5c-.2.2-.3.4-.2.7.2.3.8 1.3 1.8 2.1 1.2 1.1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1l.8-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.4 0 .1 0 .8-.2 1.4Z" />
  </svg>
);

const socials = [
  { name: 'Facebook', href: 'https://web.facebook.com/smic360limited', icon: <IconFacebook /> },
  { name: 'Instagram', href: 'https://www.instagram.com/explore/locations/1015916517/smic360-limited/', icon: <IconInstagram /> },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/smic360-limited/posts/?feedView=all', icon: <IconLinkedIn /> },
  { name: 'WhatsApp', href: 'https://wa.me/233244783099', icon: <IconWhatsApp /> },
];

export default function ContactPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [error, setError] = useState('');

  const openBook = () => setBookOpen(true);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (String(formData.get('_gotcha') || '').trim()) {
      setSubmitted(true);
      setLoading(false);
      return;
    }
    try {
      const result = await submitForm('contact', formData);
      if (result.ok) {
        setSubmitted(true);
        trackLead('contact_form', { service: String(formData.get('service') || '') });
      } else {
        setError('Could not send your message. Please try again or call 024 478 3099.');
      }
    } catch {
      setError('Could not send your message. Check your connection and try again.');
    }
    setLoading(false);
  };

  const contacts: { icon: React.ReactNode; title: string; content?: string | null; links?: string[] }[] = [
    {
      icon: <IconPin />,
      title: 'Head Office',
      content: '1st Floor, Verostina House\nOpp. DSTV Office, Comm. 18\nOff Spintex Road, Accra',
    },
    {
      icon: <IconPhone />,
      title: 'Contact Numbers',
      content: null,
      links: ['tel:+233244783099|024 478 3099', 'tel:+233208812164|020 881 2164', 'tel:+233302925478|+233 30 292 5478'],
    },
    {
      icon: <IconMail />,
      title: 'Email Us',
      content: null,
      links: ['mailto:christie@smic360.com|christie@smic360.com', 'mailto:info@smic360.com|info@smic360.com'],
    },
    {
      icon: <IconClock />,
      title: 'Office Hours',
      content: 'Mon – Fri: 8:00 AM – 4:00 PM',
    },
  ];

  return (
    <>
      <style>{`
        .wf-label { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.6px; text-transform:uppercase; }
        .wf-container { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; }
        @media (max-width:768px){ .wf-container{padding:0 1.25rem;} }

        /* ── Hero ── */
        .ct-hero { position:relative; overflow:hidden; background:${WF.black}; color:${WF.cream}; padding:10.5rem 0 7rem; }
        .ct-hero-bg { position:absolute; inset:0; background-size:cover; background-position:center 35%; background-repeat:no-repeat; transform:scale(1.03); }
        .ct-hero::before { content:""; position:absolute; inset:0; z-index:1; background:linear-gradient(105deg, rgba(7,3,3,0.9) 0%, rgba(7,3,3,0.74) 42%, rgba(7,3,3,0.36) 100%); }
        @media (max-width:768px){ .ct-hero{padding:9.5rem 0 5rem;} .ct-hero::before{background:linear-gradient(180deg, rgba(7,3,3,0.9) 0%, rgba(7,3,3,0.78) 55%, rgba(7,3,3,0.62) 100%);} }
        .ct-hero::after { content:""; position:absolute; z-index:1; width:520px; height:520px; right:-160px; top:-180px; border-radius:50%; background:radial-gradient(circle, rgba(76,224,167,0.22), transparent 70%); pointer-events:none; }
        .ct-hero-inner { position:relative; z-index:2; max-width:760px; }
        .ct-hero h1 { font-family:'Lora',serif; font-size:clamp(2.4rem,5.4vw,4rem); line-height:1.05; color:${WF.cream}; margin:.5rem 0 0; font-weight:600; letter-spacing:-0.01em; }
        .ct-hero h1 em { font-style:italic; color:${WF.green}; }
        .ct-hero p { color:rgba(226,220,207,0.78); font-size:1.125rem; line-height:1.7; max-width:34rem; margin:1.35rem 0 0; }
        .ct-hero-actions { display:flex; flex-wrap:wrap; gap:.85rem; margin-top:2rem; }
        .ct-hero-meta { display:flex; flex-wrap:wrap; gap:.6rem 1.6rem; margin-top:2.4rem; padding-top:1.5rem; border-top:1px solid rgba(226,220,207,0.14); font-family:'Geist',sans-serif; font-size:12px; letter-spacing:.4px; color:rgba(226,220,207,0.62); }
        .ct-hero-meta span { display:inline-flex; align-items:center; gap:.5rem; }
        .ct-hero-meta i { width:6px; height:6px; border-radius:50%; background:${WF.green}; flex-shrink:0; }
        /* Hero text entrance */
        .hero-anim-label { animation: heroLabelIn .8s cubic-bezier(0.22,1,0.36,1) .35s both; }
        .ct-line { display:block; overflow:hidden; padding-bottom:.12em; margin-bottom:-.12em; }
        .hero-line-in { display:inline-block; animation: heroLineUp 1s cubic-bezier(0.22,1,0.36,1) both; }
        .ct-line:nth-child(1) .hero-line-in { animation-delay:.45s; }
        .ct-line:nth-child(2) .hero-line-in { animation-delay:.57s; }
        .hero-fade { animation: heroFadeUp .8s cubic-bezier(0.22,1,0.36,1) both; animation-delay: var(--d, .7s); }
        @keyframes heroLabelIn { from { opacity:0; letter-spacing:3.4px; transform:translateY(6px); } to { opacity:1; letter-spacing:1.6px; transform:none; } }
        @keyframes heroLineUp { from { opacity:0; transform:translateY(115%); } to { opacity:1; transform:translateY(0); } }
        @keyframes heroFadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
        @media (prefers-reduced-motion: reduce) { .hero-anim-label, .hero-line-in, .hero-fade { animation:none !important; opacity:1 !important; transform:none !important; } }

        /* ── Buttons ── */
        .ct-btn { display:inline-flex; align-items:center; justify-content:center; gap:.55rem; padding:14px 26px; border-radius:8px; font-family:'IBM Plex Mono',monospace; font-size:13px; font-weight:600; letter-spacing:.4px; text-decoration:none; cursor:pointer; border:1px solid transparent; transition:transform .2s ease, box-shadow .2s ease, background .2s ease, border-color .2s ease, color .2s ease; }
        .ct-btn svg { transition:transform .2s ease; }
        .ct-btn:hover svg { transform:translateX(3px); }
        .ct-btn:focus-visible { outline:2px solid ${WF.green}; outline-offset:3px; }
        .ct-btn-light { background:${WF.cream}; color:${WF.black}; }
        .ct-btn-light:hover { transform:translateY(-2px); box-shadow:0 12px 30px rgba(226,220,207,0.22); }
        .ct-btn-ghost { background:rgba(226,220,207,0.06); color:${WF.cream}; border-color:rgba(226,220,207,0.28); }
        .ct-btn-ghost:hover { background:rgba(226,220,207,0.12); border-color:${WF.cream}; }
        .ct-btn-dark { background:${WF.black}; color:${WF.cream}; }
        .ct-btn-dark:hover { transform:translateY(-2px); box-shadow:0 12px 28px rgba(7,3,3,0.22); background:${WF.dark}; }
        .ct-btn-outline { background:transparent; color:${WF.black}; border-color:rgba(7,3,3,0.22); }
        .ct-btn-outline:hover { border-color:${WF.black}; background:rgba(7,3,3,0.04); }

        /* ── Main section ── */
        .ct-main { background:${WF.paper}; padding:5.5rem 0 6rem; }
        @media (max-width:768px){ .ct-main{padding:3.5rem 0 4rem;} }
        .ct-intro { display:flex; align-items:flex-end; justify-content:space-between; gap:2rem; margin-bottom:2.75rem; flex-wrap:wrap; }
        .ct-intro .wf-label { color:#0b6b4c; display:block; margin-bottom:.85rem; }
        .ct-intro h2 { font-family:'Lora',serif; font-size:clamp(1.85rem,3.4vw,2.65rem); font-weight:600; line-height:1.1; color:${WF.black}; }
        .ct-intro h2 em { font-style:italic; }
        .ct-intro p { color:#5a5a5a; font-size:.95rem; line-height:1.7; max-width:24rem; }
        .ct-grid { display:grid; grid-template-columns:minmax(0, 0.9fr) minmax(0, 1.1fr); gap:3rem; align-items:start; }
        @media (max-width:980px){ .ct-grid{grid-template-columns:1fr; gap:2.5rem;} }

        /* info cards */
        .ct-cards { display:grid; grid-template-columns:1fr; gap:.9rem; }
        .ct-card { display:flex; gap:1.05rem; align-items:flex-start; padding:1.35rem 1.4rem; background:${WF.white}; border:1px solid rgba(7,3,3,0.07); border-radius:14px; transition:transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
        .ct-card:hover { transform:translateY(-3px); box-shadow:0 16px 36px rgba(7,3,3,0.07); border-color:rgba(7,3,3,0.12); }
        .ct-card-icon { width:44px; height:44px; flex-shrink:0; border-radius:12px; background:${WF.black}; color:${WF.green}; display:flex; align-items:center; justify-content:center; }
        .ct-card h3 { font-family:'Lora',serif; font-size:1.1rem; font-weight:600; margin:0 0 .4rem; color:${WF.black}; }
        .ct-card p, .ct-card a { display:block; color:#5a5a5a; font-size:.92rem; line-height:1.65; text-decoration:none; }
        .ct-card a { color:${WF.black}; font-weight:500; width:fit-content; border-bottom:1px solid transparent; transition:border-color .2s ease, color .2s ease; }
        .ct-card a:hover { border-color:${WF.green}; }
        .ct-social { display:flex; align-items:center; gap:.75rem; flex-wrap:wrap; margin-top:1.6rem; padding-top:1.4rem; border-top:1px solid rgba(7,3,3,0.08); }
        .ct-social-label { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.2px; text-transform:uppercase; color:rgba(7,3,3,0.45); margin-right:.35rem; }
        .ct-social a { width:40px; height:40px; border-radius:10px; background:rgba(7,3,3,0.05); color:${WF.black}; display:flex; align-items:center; justify-content:center; text-decoration:none; transition:background .2s ease, color .2s ease, transform .2s ease; }
        .ct-social a:hover { background:${WF.black}; color:${WF.green}; transform:translateY(-2px); }
        .ct-social a:focus-visible { outline:2px solid ${WF.green}; outline-offset:2px; }

        /* form card */
        .ct-form-card { position:relative; background:${WF.white}; border:1px solid rgba(7,3,3,0.08); border-radius:18px; padding:2.25rem 2.35rem 2rem; box-shadow:0 24px 60px rgba(7,3,3,0.07); overflow:hidden; }
        .ct-form-card::before { content:""; position:absolute; top:0; left:0; right:0; height:4px; background:linear-gradient(90deg, ${WF.black}, ${WF.green}); }
        @media (max-width:600px){ .ct-form-card{padding:1.65rem 1.35rem 1.5rem; border-radius:14px;} }
        .ct-form-card h3 { font-family:'Lora',serif; font-size:1.75rem; font-weight:600; color:${WF.black}; margin:0 0 .35rem; }
        .ct-form-card > p, .ct-form-intro { color:#5a5a5a; font-size:.92rem; line-height:1.65; margin-bottom:1.65rem; }
        .ct-form label { display:block; font-family:'Geist',sans-serif; font-size:10.5px; font-weight:700; letter-spacing:.9px; text-transform:uppercase; margin-bottom:.45rem; color:${WF.black}; }
        .ct-form input, .ct-form select, .ct-form textarea { width:100%; padding:0.8rem 1rem; height:50px; border:1px solid rgba(7,3,3,0.14); border-radius:9px; font-family:'Inter',sans-serif; font-size:.9375rem; background:${WF.paper}; color:${WF.black}; transition:border-color .2s ease, box-shadow .2s ease, background .2s ease; }
        .ct-form textarea { height:124px; padding:0.8rem 1rem; resize:vertical; min-height:110px; }
        .ct-form input::placeholder, .ct-form textarea::placeholder { color:rgba(7,3,3,0.38); }
        .ct-form input:focus, .ct-form select:focus, .ct-form textarea:focus { outline:none; border-color:${WF.green}; background:${WF.white}; box-shadow:0 0 0 4px rgba(76,224,167,0.2); }
        .ct-form .row { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
        @media (max-width:600px){ .ct-form .row{grid-template-columns:1fr; gap:0;} }
        .ct-form .group { margin-bottom:1.15rem; }
        .ct-submit { width:100%; padding:15px; margin-top:.25rem; }
        .ct-submit:disabled { opacity:.7; cursor:not-allowed; transform:none; box-shadow:none; }
        .ct-consent { font-size:12px; color:#6b6b6b; line-height:1.6; margin-top:14px; }
        .ct-consent a { color:${WF.black}; text-decoration:underline; }
        .ct-success { text-align:center; padding:2.5rem 0 2rem; }
        .ct-success-icon { width:64px; height:64px; margin:0 auto 1.25rem; border-radius:50%; background:rgba(76,224,167,0.18); color:#0b6b4c; display:flex; align-items:center; justify-content:center; }
        .ct-success h3 { font-size:1.9rem; margin-bottom:.6rem; }
        .ct-success p { color:#5a5a5a; font-size:.95rem; line-height:1.7; margin:0 auto 1.6rem; max-width:24rem; }

        /* ── Map section ── */
        .ct-map { background:${WF.sand}; padding:5.5rem 0; }
        @media (max-width:768px){ .ct-map{padding:3.5rem 0;} }
        .ct-map-grid { display:grid; grid-template-columns:minmax(0, 0.8fr) minmax(0, 1.2fr); gap:2.75rem; align-items:center; }
        @media (max-width:980px){ .ct-map-grid{grid-template-columns:1fr; gap:1.75rem;} }
        .ct-map-copy .wf-label { color:#0b6b4c; display:block; margin-bottom:.85rem; }
        .ct-map-copy h2 { font-family:'Lora',serif; font-size:clamp(1.85rem,3.4vw,2.5rem); font-weight:600; line-height:1.1; color:${WF.black}; margin:0 0 1rem; }
        .ct-map-copy h2 em { font-style:italic; }
        .ct-map-copy p { color:#5a5a5a; font-size:.97rem; line-height:1.75; margin-bottom:1.35rem; }
        .ct-map-address { display:grid; gap:.6rem; margin-bottom:1.65rem; }
        .ct-map-address div { display:flex; gap:.7rem; align-items:flex-start; font-size:.93rem; color:${WF.black}; line-height:1.55; }
        .ct-map-address svg { flex-shrink:0; margin-top:2px; color:#0b6b4c; }
        .ct-map-actions { display:flex; flex-wrap:wrap; gap:.75rem; }
        .ct-map-box { position:relative; border-radius:18px; overflow:hidden; height:420px; background:${WF.white}; border:1px solid rgba(7,3,3,0.08); box-shadow:0 24px 60px rgba(7,3,3,0.1); }
        @media (max-width:600px){ .ct-map-box{height:320px; border-radius:14px;} }
        .ct-map-box iframe { display:block; width:100%; height:100%; border:0; }
        .ct-map-placeholder { height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:2rem; gap:1rem; background:radial-gradient(circle at 30% 20%, rgba(76,224,167,0.12), transparent 55%), ${WF.white}; }
        .ct-map-placeholder p { color:#5a5a5a; font-size:.92rem; max-width:26rem; line-height:1.6; margin:0; }

        /* ── CTA ── */
        .ct-cta { position:relative; overflow:hidden; background:${WF.black}; color:${WF.cream}; padding:5.5rem 0; text-align:center; }
        .ct-cta::before { content:""; position:absolute; inset:0; background:radial-gradient(ellipse at 50% 0%, rgba(76,224,167,0.16), transparent 60%); pointer-events:none; }
        .ct-cta-inner { position:relative; z-index:1; }
        .ct-cta h2 { font-family:'Lora',serif; font-size:clamp(2rem,4vw,3rem); color:${WF.cream}; margin:0 auto 1rem; max-width:36rem; line-height:1.1; }
        .ct-cta h2 em { font-style:italic; color:${WF.green}; }
        .ct-cta p { color:rgba(226,220,207,0.68); max-width:36rem; margin:0 auto 2rem; line-height:1.7; }
        .ct-cta-actions { display:flex; gap:.85rem; justify-content:center; flex-wrap:wrap; }

        @media (prefers-reduced-motion: reduce){ .ct-btn, .ct-card, .ct-social a, .ct-btn svg { transition:none; } .ct-card:hover, .ct-social a:hover, .ct-btn:hover { transform:none; } }
      `}</style>

      <div className="wf-page">
        <ScrollReveal />
        <Navbar onBookClick={openBook} />
        <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

        {/* Hero */}
        <section className="ct-hero">
          <div
            className="ct-hero-bg"
            style={{ backgroundImage: 'url(https://res.cloudinary.com/dwsl2ktt2/image/upload/f_auto,q_auto,w_1600/v1777872031/PROCURE_cmjr84.jpg)' }}
          />
          <div className="wf-container ct-hero-inner">
            <span className="wf-label hero-anim-label" style={{ color: WF.green, display: 'block' }}>Get In Touch</span>
            <h1>
              <span className="hero-line"><span className="hero-line-in">We&apos;d Love To</span></span>
              <span className="hero-line"><span className="hero-line-in"><em>Hear From You</em></span></span>
            </h1>
            <p className="hero-fade" style={{ '--d': '0.7s' } as React.CSSProperties}>Do you have a project in mind? We are just a call away and ready to help your business scale.</p>
            <div className="ct-hero-actions hero-fade" style={{ '--d': '0.82s' } as React.CSSProperties}>
              <button type="button" onClick={openBook} className="ct-btn ct-btn-light">
                Book a consultation <IconArrow />
              </button>
              <a href="#contact-form" className="ct-btn ct-btn-ghost">
                Send a message <IconArrow />
              </a>
            </div>
            <div className="ct-hero-meta hero-fade" style={{ '--d': '0.94s' } as React.CSSProperties}>
              <span><i />Spintex Road, Accra</span>
              <span><i />Mon – Fri, 8:00 AM – 4:00 PM</span>
              <span><i />Reply within 2 business hours</span>
            </div>
          </div>
        </section>

        {/* Contact details + form */}
        <section className="ct-main">
          <div className="wf-container">
            <div className="ct-intro">
              <div>
                <span className="wf-label">Contact details</span>
                <h2>Reach the right team, <em>faster.</em></h2>
              </div>
              <p>Call, email, or send the form. Tell us what you need and the team that handles it will reply.</p>
            </div>

            <div className="ct-grid">
              {/* Info */}
              <div>
                <div className="ct-cards">
                  {contacts.map((c, i) => (
                    <div key={i} className="ct-card">
                      <div className="ct-card-icon">{c.icon}</div>
                      <div>
                        <h3>{c.title}</h3>
                        {c.content && c.content.split('\n').map((line, j) => <p key={j}>{line}</p>)}
                        {c.links && c.links.map((l, j) => {
                          const [href, label] = l.split('|');
                          return <a key={j} href={href}>{label}</a>;
                        })}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="ct-social">
                  <span className="ct-social-label">Follow SMIC360</span>
                  {socials.map((s) => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}>
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Form */}
              <div className="ct-form-card" id="contact-form">
                {!submitted ? (
                  <>
                    <h3>Send Us a Message</h3>
                    <p className="ct-form-intro">Fill in the form and our team will get back to you within 2 business hours.</p>
                    <form className="ct-form" onSubmit={handleSubmit}>
                      <input type="hidden" name="_form" value="contact" />
                      <input type="hidden" name="_subject" value="Contact form enquiry — SMIC360 website" />
                      <input
                        type="text"
                        name="_gotcha"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
                      />
                      <div className="row">
                        <div className="group">
                          <label htmlFor="firstName">First Name</label>
                          <input id="firstName" type="text" name="firstName" placeholder="John" required autoComplete="given-name" />
                        </div>
                        <div className="group">
                          <label htmlFor="lastName">Last Name</label>
                          <input id="lastName" type="text" name="lastName" placeholder="Doe" required autoComplete="family-name" />
                        </div>
                      </div>
                      <div className="row">
                        <div className="group">
                          <label htmlFor="email">Email Address</label>
                          <input id="email" type="email" name="email" placeholder="john@example.com" required autoComplete="email" />
                        </div>
                        <div className="group">
                          <label htmlFor="phone">Phone Number</label>
                          <input id="phone" type="tel" name="phone" placeholder="e.g. 024 478 3099" pattern="[0-9\s+]{10,15}" title="Please enter a valid phone number" autoComplete="tel" />
                        </div>
                      </div>
                      <div className="group">
                        <label htmlFor="service">Service Interested In</label>
                        <select id="service" name="service" defaultValue="">
                          <option value="">Select a service...</option>
                          <option>Branding &amp; Corporate Identity</option>
                          <option>Digital Marketing</option>
                          <option>Media Buying</option>
                          <option>Real Estate</option>
                          <option>Procurement &amp; Supply Chain</option>
                          <option>Print Management</option>
                          <option>Web Development</option>
                          <option>Business Consulting</option>
                          <option>Other Enquiries</option>
                        </select>
                      </div>
                      <div className="group">
                        <label htmlFor="message">Your Message</label>
                        <textarea id="message" name="message" placeholder="Tell us about your project or need..." />
                      </div>
                      {error && (
                        <p role="alert" style={{ color: '#912018', background: '#fef0ee', border: '1px solid #f7c7c0', borderRadius: 9, padding: '10px 13px', fontSize: 13, marginBottom: '1rem', lineHeight: 1.5 }}>
                          {error}
                        </p>
                      )}
                      <button type="submit" className="ct-btn ct-btn-dark ct-submit" disabled={loading}>
                        {loading ? 'Sending...' : 'Send Message'} {!loading && <IconArrow />}
                      </button>
                      <p className="ct-consent">
                        We use these details only to respond to your enquiry. See our <Link href="/privacy">Privacy Policy</Link>. Please do not send sensitive information.
                      </p>
                    </form>
                  </>
                ) : (
                  <div className="ct-success">
                    <div className="ct-success-icon"><IconCheck /></div>
                    <h3>Message Sent!</h3>
                    <p>Thank you for reaching out. Our team will get back to you within 2 business hours.</p>
                    <button type="button" className="ct-btn ct-btn-outline" onClick={() => setSubmitted(false)}>
                      Send Another
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="ct-map"
        style={{ backgroundImage: `url(${clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1798777523/SMIC_360_Limited_Gold_Logo_Wallpaper_ii2gks.png', 1600)})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,3,3,0.72), rgba(7,3,3,0.88))', zIndex: 0 }} />
          <div className="wf-container">
            <div className="ct-map-grid">
              <div className="ct-map-copy">
                <span className="wf-label">Find Us</span>
                <h2>Visit Our <em>Office</em></h2>
                <p>Come meet our team and explore how SMIC360 can support your business.</p>
                <div className="ct-map-address">
                  <div>
                    <IconPin />
                    <span>1st Floor, Verostina House, Opp. DSTV Office, Comm. 18, Off Spintex Road, Accra</span>
                  </div>
                  <div>
                    <IconClock />
                    <span>Mon – Fri: 8:00 AM – 4:00 PM</span>
                  </div>
                </div>
                <div className="ct-map-actions">
                  <a
                    href="https://maps.google.com/?q=SMIC360+LIMITED"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ct-btn ct-btn-dark"
                  >
                    Get directions <IconArrowUpRight />
                  </a>
                  <button type="button" onClick={openBook} className="ct-btn ct-btn-outline">
                    Book a visit
                  </button>
                </div>
              </div>
              <div className="ct-map-box">
                {showMap ? (
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d63528.36050131504!2d-0.076514!3d5.637253!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf8402e54ac0bd%3A0x37c47d7434f4203c!2sSMIC360%20LIMITED!5e0!3m2!1sen!2sus!4v1777199771968!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="SMIC360 Location"
                  />
                ) : (
                  <div className="ct-map-placeholder">
                    <p>The map is provided by Google. Load it only if you accept Google&apos;s data use.</p>
                    <button type="button" onClick={() => setShowMap(true)} className="ct-btn ct-btn-dark">
                      Load Google Map <IconArrow />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="ct-cta">
          <div className="wf-container ct-cta-inner">
            <h2>Ready to grow <em>your business?</em></h2>
            <p>Partner with SMIC360 for marketing, real estate and procurement.</p>
            <div className="ct-cta-actions">
              <button type="button" onClick={openBook} className="ct-btn ct-btn-light">
                Book a consultation <IconArrow />
              </button>
              <a href="#contact-form" className="ct-btn ct-btn-ghost">
                Get in touch
              </a>
            </div>
          </div>
        </section>

        <ChatPanel />
        <Footer onBookClick={openBook} />
      </div>
    </>
  );
}
