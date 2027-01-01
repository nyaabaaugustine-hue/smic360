'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';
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

const teamMembers = [
  {
    id: 'christiana',
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777112403/CHRISTIANA_pmwgsx.jpg',
    name: 'Christiana',
    role: 'Founder & CEO',
    bio: 'Over 20 years of industry experience excelling in Advertising, Marketing, and Business Management.',
    fullBio:
      "Christiana is the Founder and CEO of SMIC360 Limited. With over 20 years of industry experience, she has excelled in Advertising, Marketing, Business Management, and Hospitality. She also serves as the Managing Director of Moonlight Shipping, Facility Manager of Christie's Homestay, Project Manager of The Phoenix Enclave, and Business Manager for Eagle EL Salt Ghana Limited and Osabusquare.",
  },
  {
    id: 'alberta',
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777112403/ALBERTA_jbrc1f.jpg',
    name: 'Alberta',
    role: 'Finance Manager',
    bio: 'Strategic insight and financial acumen with an MBA in Finance from UGBS and 9+ years of experience.',
    fullBio:
      "Alberta holds a background in Sociology & Linguistics and an MBA in Finance from UGBS. She brings a unique blend of strategic insight and financial acumen to SMIC360. With over nine years of experience in administration and finance, she ensures the seamless execution of all projects, oversees financial operations, and manages budgeting to guarantee the company's financial health.",
  },
  {
    id: 'samuel',
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777112169/NII-BOYE_mixzve.jpg',
    name: 'Samuel',
    role: 'Creative & Production Manager',
    bio: 'Creative lead with 15+ years of experience crafting visually captivating and impactful marketing campaigns.',
    fullBio:
      'Samuel is a dynamic Creative & Production Manager with over 15 years of experience and a BFA in Publishing. He leads the creative team in delivering innovative and impactful marketing solutions. Leveraging his deep expertise in design and creative direction, Samuel crafts visually captivating campaigns that resonate with target audiences and effectively drive client success.',
  },
];

function TeamModal({ member, onClose }: { member: (typeof teamMembers)[0] | null; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted) return;
    if (member) {
      const w = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.overflow = 'hidden';
      document.documentElement.style.paddingRight = w + 'px';
    } else {
      document.documentElement.style.overflow = '';
      document.documentElement.style.paddingRight = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.documentElement.style.paddingRight = '';
    };
  }, [member, mounted]);
  useEffect(() => {
    if (!member) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [member, onClose]);
  if (!mounted || !member) return null;
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tm-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(7,3,3,0.92)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 999999,
        padding: '20px 16px',
        overflowY: 'auto',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: WF.paper,
          width: '100%',
          maxWidth: 620,
          borderRadius: 8,
          overflow: 'hidden',
          boxShadow: '0 40px 100px rgba(0,0,0,0.55)',
          borderTop: `3px solid ${WF.cream}`,
        }}
      >
        <div
          style={{
            background: WF.dark,
            padding: '32px 28px',
            display: 'flex',
            gap: 22,
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              position: 'absolute',
              top: 14,
              right: 14,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#fff',
              width: 36,
              height: 36,
              borderRadius: 4,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
              zIndex: 10,
            }}
          >
            ✕
          </button>
          <Image
            src={clImg(member.img, 400)}
            alt={member.name}
            width={110}
            height={110}
            style={{
              width: 110,
              height: 110,
              borderRadius: 4,
              objectFit: 'cover',
              border: `2px solid ${WF.cream}`,
              flexShrink: 0,
            }}
          />
          <div>
            <h3
              id="tm-title"
              style={{
                fontFamily: "'Lora', serif",
                fontSize: 26,
                fontWeight: 600,
                color: WF.cream,
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              {member.name}
            </h3>
            <div
              style={{
                color: WF.green,
                fontWeight: 500,
                fontSize: 12,
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                marginTop: 6,
                fontFamily: "'Geist', sans-serif",
              }}
            >
              {member.role}
            </div>
          </div>
        </div>
        <div
          style={{
            padding: '28px 32px 36px',
            color: '#5a5a5a',
            lineHeight: 1.85,
            fontSize: 15.5,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          {member.fullBio}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function AboutPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [teamModal, setTeamModal] = useState<(typeof teamMembers)[0] | null>(null);
  const [openSdg, setOpenSdg] = useState<number | null>(null);

  const openBook = () => setBookOpen(true);

  useEffect(() => {
    if (window.location.hash !== '#team') return;
    const scrollToTeam = () => document.getElementById('team')?.scrollIntoView({ behavior: 'instant' });
    const t = setTimeout(scrollToTeam, 250);
    window.addEventListener('load', scrollToTeam, { once: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener('load', scrollToTeam);
    };
  }, []);

  const sdgs = [
    {
      num: 'SDG 5',
      title: 'Gender Equality',
      color: '#EF402B',
      img: '/images/sdgs/sdg-05.png',
      text: 'As a woman-owned and funded company, our foundation is built on the principles of gender equality. We are dedicated to ensuring equal opportunities and fair representation within our team, and we advocate for diversity and inclusion across the industries we serve. We believe that empowering all individuals is essential for sustainable growth.',
    },
    {
      num: 'SDG 8',
      title: 'Decent Work & Economic Growth',
      color: '#A21942',
      img: '/images/sdgs/sdg-08.png',
      text: 'We contribute to economic prosperity by creating meaningful employment opportunities and fostering a positive and inclusive work environment. Through our core business — delivering efficient advertising, innovative real estate solutions, and reliable procurement services — we drive business success for our clients, thereby fueling broader economic growth.',
    },
    {
      num: 'SDG 9',
      title: 'Industry, Innovation & Infrastructure',
      color: '#F36D25',
      img: '/images/sdgs/sdg-09.png',
      text: 'Our work directly supports the development of sustainable industries and resilient infrastructure. We continuously innovate to improve our processes and provide cutting-edge solutions. Our real estate and procurement projects contribute to building the infrastructure that supports a thriving and modern economy.',
    },
  ];

  return (
    <>
      <style>{`
        .wf-label { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.6px; text-transform:uppercase; }
        .wf-btn { font-family:'IBM Plex Mono',sans-serif; font-size:13px; font-weight:600; letter-spacing:0.4px; }
        .wf-section { padding: 6rem 0; }
        @media (max-width:768px){ .wf-container{padding:0 1.25rem;} .wf-section{padding:4rem 0;} }
        .wf-hero { background:${WF.black}; color:${WF.cream}; padding:4rem 0 5rem; position:relative; overflow:hidden; }
        .wf-hero h1 { font-size:clamp(2.5rem,5.5vw,4.5rem); line-height:1.05; color:${WF.cream}; }
        .wf-hero p { color:rgba(226,220,207,0.72); font-size:1.125rem; line-height:1.7; max-width:44rem; margin:1.5rem 0 2.5rem; }
        /* Hero text entrance */
        .abt-hero-label { animation: abtLabelIn 0.8s cubic-bezier(0.22,1,0.36,1) 0.35s both; }
        .abt-line { display:block; overflow:hidden; padding-bottom:0.12em; margin-bottom:-0.12em; }
        .abt-line-in { display:inline-block; animation: abtLineUp 1s cubic-bezier(0.22,1,0.36,1) 0.45s both; }
        .abt-hero-fade { animation: abtFadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both; animation-delay: var(--d, 0.66s); }
        @keyframes abtLabelIn { from { opacity:0; letter-spacing:3.4px; transform:translateY(6px); } to { opacity:1; letter-spacing:1.6px; transform:none; } }
        @keyframes abtLineUp { from { opacity:0; transform:translateY(115%); } to { opacity:1; transform:translateY(0); } }
        @keyframes abtFadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
        @media (prefers-reduced-motion: reduce) { .abt-hero-label, .abt-line-in, .abt-hero-fade { animation:none !important; opacity:1 !important; transform:none !important; } }
        .wf-btn-primary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:${WF.cream}; color:${WF.black}; text-decoration:none; border:none; cursor:pointer; transition:transform .2s, box-shadow .2s; }
        .wf-btn-primary:hover { transform:translateY(-2px); box-shadow:0 10px 30px rgba(226,220,207,0.25); }
        .wf-btn-secondary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:transparent; color:${WF.cream}; text-decoration:none; border:1px solid rgba(226,220,207,0.3); cursor:pointer; transition:background .2s, border-color .2s; }
        .wf-btn-secondary:hover { background:rgba(226,220,207,0.08); border-color:${WF.cream}; }
        .wf-img { width:100%; height:100%; object-fit:cover; border-radius:4px; }
        .wf-stats { background:${WF.dark}; color:${WF.cream}; padding:6rem 0; position:relative; overflow:hidden; }
        .wf-stats::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at 50% 0%, rgba(76,224,167,0.12), transparent 60%); pointer-events:none; }
        .wf-stats-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:1.5rem; position:relative; z-index:1; }
        @media (max-width:768px){ .wf-stats-grid{grid-template-columns:repeat(2,1fr);} }
        .wf-stat { text-align:center; padding:2rem 1.25rem; border:1px solid rgba(226,220,207,0.12); border-radius:12px; background:rgba(226,220,207,0.04); backdrop-filter:blur(4px); transition:transform .4s cubic-bezier(0.22,1,0.36,1), border-color .4s ease, box-shadow .4s ease; animation: statEnter .8s cubic-bezier(0.22,1,0.36,1) both; }
        .wf-stat:nth-child(1) { animation-delay:.2s; }
        .wf-stat:nth-child(2) { animation-delay:.35s; }
        .wf-stat:nth-child(3) { animation-delay:.5s; }
        .wf-stat:nth-child(4) { animation-delay:.65s; }
        .wf-stat:hover { transform:translateY(-8px); border-color:rgba(76,224,167,0.4); box-shadow:0 20px 50px rgba(0,0,0,0.3); }
        .wf-stat-num { font-family:'Lora',serif; font-size:clamp(2.5rem,4.5vw,3.5rem); font-weight:600; color:${WF.cream}; line-height:1; display:inline-block; animation: numBounce 1.2s cubic-bezier(0.34,1.56,0.64,1) both; }
        .wf-stat:nth-child(1) .wf-stat-num { animation-delay:.4s; }
        .wf-stat:nth-child(2) .wf-stat-num { animation-delay:.55s; }
        .wf-stat:nth-child(3) .wf-stat-num { animation-delay:.7s; }
        .wf-stat:nth-child(4) .wf-stat-num { animation-delay:.85s; }
        .wf-stat-num span { color:${WF.green}; }
        .wf-stat-label { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.4px; text-transform:uppercase; color:rgba(226,220,207,0.55); margin-top:0.6rem; animation: fadeUp .6s cubic-bezier(0.22,1,0.36,1) both; }
        .wf-stat:nth-child(1) .wf-stat-label { animation-delay:.5s; }
        .wf-stat:nth-child(2) .wf-stat-label { animation-delay:.65s; }
        .wf-stat:nth-child(3) .wf-stat-label { animation-delay:.8s; }
        .wf-stat:nth-child(4) .wf-stat-label { animation-delay:.95s; }
        .wf-stat-desc { font-size:0.8rem; color:rgba(226,220,207,0.35); margin-top:0.3rem; animation: fadeUp .6s cubic-bezier(0.22,1,0.36,1) both; }
        .wf-stat:nth-child(1) .wf-stat-desc { animation-delay:.6s; }
        .wf-stat:nth-child(2) .wf-stat-desc { animation-delay:.75s; }
        .wf-stat:nth-child(3) .wf-stat-desc { animation-delay:.9s; }
        .wf-stat:nth-child(4) .wf-stat-desc { animation-delay:1.05s; }
        @keyframes statEnter { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:none; } }
        @keyframes numBounce { from { opacity:0; transform:scale(0.5) translateY(20px); } 60% { transform:scale(1.1) translateY(-5px); } to { opacity:1; transform:scale(1) translateY(0); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:none; } }
        @media (prefers-reduced-motion: reduce) { .wf-stat, .wf-stat-num, .wf-stat-label, .wf-stat-desc { animation:none !important; opacity:1 !important; transform:none !important; } }
        .wf-cards { display:grid; grid-template-columns:repeat(3,1fr); gap:1.5rem; margin-top:3rem; }
        @media (max-width:900px){ .wf-cards{grid-template-columns:1fr;} }
        .wf-card { background:${WF.white}; border:1px solid rgba(7,3,3,0.08); border-radius:4px; padding:2rem; transition:transform .25s, box-shadow .25s; }
        .wf-card:hover { transform:translateY(-4px); box-shadow:0 12px 32px rgba(7,3,3,0.08); }
        .wf-card h3 { font-size:1.35rem; margin-bottom:.75rem; }
        .wf-card p { color:#5a5a5a; line-height:1.7; font-size:0.95rem; }
        .wf-team { background:${WF.paper}; scroll-margin-top: 96px; }
        .wf-team-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:2rem; margin-top:3rem; }
        @media (max-width:900px){ .wf-team-grid{grid-template-columns:1fr;} }
        .wf-team-card { background:${WF.white}; border:1px solid rgba(7,3,3,0.08); border-radius:4px; overflow:hidden; cursor:pointer; transition:transform .25s, box-shadow .25s; }
        .wf-team-card:hover { transform:translateY(-4px); box-shadow:0 12px 32px rgba(7,3,3,0.08); }
        .wf-team-card img { width:100%; height:280px; object-fit:cover; object-position:top center; margin-bottom:0; }
        .wf-team-body { padding:1.5rem; }
        .wf-team-body h3 { font-size:1.25rem; margin-bottom:.25rem; }
        .wf-team-role { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.2px; text-transform:uppercase; color:${WF.green}; margin-bottom:.75rem; }
        .wf-team-body p { color:#5a5a5a; line-height:1.6; font-size:0.9rem; }
        .wf-sdg { background:${WF.sand}; position:relative; overflow:hidden; }
        .wf-sdg-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1.5rem; align-items:stretch; }
        @media (max-width:900px){ .wf-sdg-grid{grid-template-columns:1fr;} }
        .wf-sdg-item { display:flex; flex-direction:column; background:${WF.white}; border-radius:16px; padding:1.75rem 1.75rem 1.5rem; border:1px solid rgba(7,3,3,0.07); box-shadow:0 2px 10px rgba(7,3,3,0.04); transition:transform .3s cubic-bezier(0.22,1,0.36,1), box-shadow .3s cubic-bezier(0.22,1,0.36,1); }
        .wf-sdg-item:hover { transform:translateY(-6px); box-shadow:0 22px 48px rgba(7,3,3,0.12); }
        .wf-sdg-head { display:flex; align-items:center; gap:1rem; margin-bottom:1.2rem; }
        .wf-sdg-icon { width:72px; height:72px; border-radius:12px; object-fit:cover; flex-shrink:0; box-shadow:0 6px 16px rgba(7,3,3,0.12); }
        .wf-sdg-num { font-family:'Geist',sans-serif; font-size:11px; font-weight:700; letter-spacing:1.6px; text-transform:uppercase; margin-bottom:.3rem; }
        .wf-sdg-item h3 { font-family:'Lora',serif; font-size:1.3rem; font-weight:600; line-height:1.2; color:${WF.black}; }
        .wf-sdg-item p { color:#5a5a5a; line-height:1.75; font-size:0.95rem; margin-bottom:1.35rem; }
        .wf-sdg-link { margin-top:auto; display:inline-flex; align-items:center; gap:.4rem; width:fit-content; font-family:'IBM Plex Mono',monospace; font-size:12.5px; font-weight:600; color:${WF.black}; text-decoration:none; border-bottom:1px solid rgba(7,3,3,0.25); padding-bottom:2px; transition:gap .2s ease, border-color .2s ease; }
        .wf-sdg-link:hover { gap:.7rem; border-color:${WF.black}; }
        .wf-sdg-more { display:flex; justify-content:center; margin-top:2.25rem; }
        @media (prefers-reduced-motion: reduce){ .wf-sdg-item, .wf-sdg-link { transition:none; } .wf-sdg-item:hover { transform:none; } }
        .wf-values { display:grid; grid-template-columns:repeat(3,1fr); gap:1rem; margin-top:2rem; }
        @media (max-width:768px){ .wf-values{grid-template-columns:repeat(2,1fr);} }
        .wf-value { background:${WF.white}; border:1px solid rgba(7,3,3,0.08); border-radius:4px; padding:1.25rem; text-align:center; font-family:'Lora',serif; font-weight:600; font-size:1rem; }
        .wf-cta { background:${WF.black}; color:${WF.cream}; padding:6rem 0; text-align:center; }
        .wf-cta h2 { font-size:clamp(2rem,4vw,3.25rem); color:${WF.cream}; margin-bottom:1rem; }
        .wf-cta p { color:rgba(226,220,207,0.65); max-width:36rem; margin:0 auto 2rem; line-height:1.7; }
      `}</style>

      <div className="wf-page">
        <ScrollReveal />
        <Navbar onBookClick={openBook} />
        <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />
        <TeamModal member={teamModal} onClose={() => setTeamModal(null)} />

        {/* Hero */}
        <section className="wf-hero" style={{ backgroundImage: `url(${clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778495883/sd_akkqko.jpg', 1600)})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,3,3,0.72), rgba(7,3,3,0.88))', zIndex: 0 }} />
          <div className="wf-container" style={{ position: 'relative', zIndex: 1 }}>
            <span className="wf-label abt-hero-label" style={{ color: WF.green, display: 'block', marginBottom: '1.5rem' }}>
              About Us
            </span>
            <h1>
              <span className="abt-line"><span className="abt-line-in">Building <em style={{ fontStyle: 'italic', color: WF.cream }}>Legacies</em></span></span>
            </h1>
            <p className="abt-hero-fade" style={{ '--d': '0.66s' } as React.CSSProperties}>
              SMIC360 Limited — the Preferred Advertising Agency in Ghana &amp; Beyond. Our story is
              one of creativity, professionalism, and transformative impact across Ghana&apos;s
              business landscape.
            </p>
            <div className="abt-hero-fade" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', '--d': '0.8s' } as React.CSSProperties}>
              <button onClick={openBook} className="wf-btn wf-btn-primary">
                Book a free call
              </button>
              <Link href="/portfolio" className="wf-btn wf-btn-secondary">
                View our work
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="wf-stats">
          <div className="wf-container">
            <div className="wf-stats-grid">
              {[
                { num: 150, suffix: '+', label: 'Projects delivered', desc: 'Across all three divisions' },
                { num: 80, suffix: '+', label: 'Happy clients', desc: 'Across Ghana & West Africa' },
                { num: 20, suffix: '+', label: 'Years of excellence', desc: 'Established since 2006' },
                { num: 3, suffix: '', label: 'Core services', desc: 'Marketing · Real Estate · Procurement' },
              ].map((s, i) => (
                <div key={i} className="wf-stat">
                  <div className="wf-stat-num">
                    {s.num}
                    <span>{s.suffix}</span>
                  </div>
                  <div className="wf-stat-label">{s.label}</div>
                  <div className="wf-stat-desc">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who we are */}
        <section className="wf-section" style={{ background: WF.paper }}>
          <div className="wf-container">
            <span className="wf-label" style={{ color: WF.green }}>Who we are</span>
            <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem', maxWidth: '40rem' }}>
              Our core solutions — a fully integrated <em style={{ fontStyle: 'italic' }}>360° approach</em>
            </h2>
            <p style={{ color: '#5a5a5a', lineHeight: 1.7, maxWidth: '44rem', marginTop: '1rem' }}>
              At SMIC360, we drive growth by aligning strategy with execution across three critical
              business pillars. We eliminate fragmentation by providing seamless, results-driven
              experiences across the entire value chain.
            </p>
            <style>{`
              .wf-sol-card { position: relative; overflow: hidden; min-height: 260px; }
              .wf-sol-card .sol-text { position: relative; z-index: 2; transition: opacity 0.35s ease; }
              .wf-sol-card .sol-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity 0.4s ease; z-index: 1; }
              .wf-sol-card:hover .sol-img { opacity: 1; }
              .wf-sol-card:hover .sol-text { opacity: 0; }
              .wf-sol-card .sol-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(7,3,3,0.15), rgba(7,3,3,0.55)); z-index: 1; opacity: 0; transition: opacity 0.4s ease; }
              .wf-sol-card:hover .sol-overlay { opacity: 1; }
              .wf-sol-card .sol-num { position: absolute; top: 14; right: 18; z-index: 3; }
            `}</style>
            <div className="wf-cards" style={{ gap: '1.5rem' }}>
              {[
                { n: '01', title: 'Advertising & Marketing', desc: 'Laying the Foundation for Brand Power & Market Dominance. A comprehensive ecosystem of creative and strategic services designed to build powerful, memorable brands that achieve sustainable growth.', img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777106950/Foxcooling-website-cover_p5grjz.jpg' },
                { n: '02', title: 'Real Estate & Hospitality', desc: 'Transforming Potential into Premium Assets. Our real estate division focuses on property development and premium hospitality through Christie’s Homestay.', img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740050/IMG_9282_wurlft.jpg' },
                { n: '03', title: 'Procurement & Supply', desc: 'Streamlining Global Sourcing with Precision and Reliability. We act as your dedicated sourcing partner, simplifying complex supply chains to deliver high-quality materials and equipment at competitive prices.', img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777106950/ec234641a21a9e03c50b708351c53603_vl5piv.jpg' },
              ].map((c, i) => (
                <div key={i} className="wf-card wf-sol-card" style={{ position: 'relative', borderTop: `3px solid ${WF.green}`, paddingTop: '1.75rem' }}>
                  <span className="sol-num" style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, fontWeight: 700, letterSpacing: '0.6px', color: 'rgba(7,3,3,0.25)' }}>{c.n}</span>
                  <Image className="sol-img" src={clImg(c.img, 600)} alt={c.title} width={600} height={400} />
                  <div className="sol-overlay" />
                  <div className="sol-text">
                    <h3 style={{ marginBottom: '0.75rem' }}>{c.title}</h3>
                    <p style={{ fontSize: 14, lineHeight: 1.7, color: 'rgba(7,3,3,0.65)' }}>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="wf-section" style={{ backgroundImage: `url(${clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1798777083/strategy-vision-planning-process-tactic-concept_53876-120126_oaqx9m.jpg', 1600)})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,3,3,0.72), rgba(7,3,3,0.88))', zIndex: 0 }} />
          <div className="wf-container" style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <span className="wf-label" style={{ color: WF.green }}>Our foundation</span>
              <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem' }}>
                Vision &amp; <em style={{ fontStyle: 'italic' }}>Mission</em>
              </h2>
            </div>
            <div className="wf-cards" style={{ gap: '1.5rem' }}>
              {[
                { tag: 'Vision', text: 'To be a globally recognized multi-sector powerhouse, delivering the excellence that empowers sustainable growth.' },
                { tag: 'Mission', text: 'To engineer growth and deliver measurable results through strategic excellence, data-informed decision-making, and operational precision — all under one roof.' },
                { tag: 'Approach', text: 'We eliminate fragmentation by providing seamless, results-driven experiences across the entire value chain — marketing, real estate and procurement.' },
              ].map((c, i) => (
                <div key={i} className="wf-card" style={{ borderLeft: `3px solid ${WF.green}`, paddingLeft: '1.5rem' }}>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, fontWeight: 700, letterSpacing: '1.6px', textTransform: 'uppercase', color: WF.green, display: 'block', marginBottom: '0.75rem' }}>{c.tag}</span>
                  <p style={{ fontSize: 15, lineHeight: 1.75, color: WF.black }}>{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="wf-section wf-team"
        style={{ backgroundImage: `url(${clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1798777523/SMIC_360_Limited_Gold_Logo_Wallpaper_ii2gks.png', 1600)})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,3,3,0.72), rgba(7,3,3,0.88))', zIndex: 0 }} />
          <div className="wf-container" style={{ position: 'relative', zIndex: 1 }}>
            <span className="wf-label" style={{ color: WF.green }}>The people</span>
            <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem', marginBottom: '1rem' }}>
              Meet <em style={{ fontStyle: 'italic' }}>the experts</em>
            </h2>
            <p style={{ color: '#5a5a5a', lineHeight: 1.7, maxWidth: '44rem', marginBottom: '1rem' }}>
              A dedicated team of strategists, creatives, and specialists united by one goal — your success.
            </p>
            <div className="wf-team-grid">
              {teamMembers.map((m, i) => (
                <div key={i} className="wf-team-card" onClick={() => setTeamModal(m)}>
                  <Image src={clImg(m.img, 400)} alt={m.name} width={600} height={280} />
                  <div className="wf-team-body">
                    <h3>{m.name}</h3>
                    <div className="wf-team-role">{m.role}</div>
                    <p>{m.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SDGs */}
        <section className="wf-section wf-sdg">
          <div className="wf-container">
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="wf-label" style={{ color: '#0b6b4c' }}>Our impact</span>
              <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem' }}>
                Our commitment to <em style={{ fontStyle: 'italic' }}>global goals</em>
              </h2>
              <p style={{ color: '#5a5a5a', lineHeight: 1.7, maxWidth: '44rem', margin: '1rem auto 0' }}>
                At SMIC360 Limited, our work is guided by a commitment to creating lasting positive
                change. We align our business practices with key United Nations Sustainable
                Development Goals (SDGs), ensuring that our success contributes to a better world.
              </p>
            </div>
            <div className="wf-sdg-grid">
              {sdgs.map((s, i) => (
                <article key={i} className="wf-sdg-item" style={{ borderTop: `4px solid ${s.color}` }}>
                  <div className="wf-sdg-head">
                    <Image className="wf-sdg-icon" src={s.img} alt={`SDG ${s.num.replace('SDG ', '')} — ${s.title}`} width={160} height={160} />
                    <div>
                      <div className="wf-sdg-num" style={{ color: s.color }}>{s.num}</div>
                      <h3>{s.title}</h3>
                    </div>
                  </div>
                  <p>{s.text}</p>
                  <Link href="/sdgs" className="wf-sdg-link">
                    How we deliver <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
            <div className="wf-sdg-more">
              <Link href="/sdgs" className="wf-btn wf-btn-primary" style={{ background: WF.black, color: WF.cream }}>
                Explore our SDG commitments →
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="wf-cta" style={{ position: 'relative', overflow: 'hidden' }}>
          <Image src={clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777694366/hp_nukt5i.jpg', 1200)} alt="" fill sizes="100vw" loading="lazy" style={{ objectFit: 'cover', zIndex: 0 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,3,3,0.78), rgba(7,3,3,0.92))', zIndex: 1 }} />
          <div className="wf-container" style={{ position: 'relative', zIndex: 2 }}>
            <h2>Ready to get started?</h2>
            <p>Talk it through with the partner who would lead the work. You get a straight answer on what to fix first.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={openBook} className="wf-btn wf-btn-primary">
                Book a free call
              </button>
              <Link href="/contact" className="wf-btn wf-btn-secondary">
                Get in touch
              </Link>
            </div>
          </div>
        </section>

        <ChatPanel />
        <Footer onBookClick={openBook} />
      </div>
    </>
  );
}
