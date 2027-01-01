'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';
import BrandingGallery from '@/components/BrandingGallery';
import { clImg } from '@/components/ui/cloudinary';

interface ServiceItem { icon: string; title: string; desc: string; }
interface ProcessStep { num: string; title: string; desc: string; }

export interface MarketingPageProps {
  badge: string;
  heroTitle: string;
  heroEm: string;
  heroDesc: string;
  heroImg: string;
  heroBgImage?: string;
  overview: string;
  services: ServiceItem[];
  process: ProcessStep[];
  ctaTitle: string;
  ctaDesc: string;
  relatedLinks: { href: string; label: string }[];
  showBrandingGallery?: boolean;
}

const WF = { black:'#070303', dark:'#0e0b0a', cream:'#e2dccf', paper:'#fdfaf8', sand:'#eae5e1', white:'#ffffff', green:'#4ce0a7' };

export default function MarketingSubPage({
  badge, heroTitle, heroEm, heroDesc, heroImg, heroBgImage, overview, services, process, ctaTitle, ctaDesc, relatedLinks, showBrandingGallery = false,
}: MarketingPageProps) {
  const [bookOpen, setBookOpen] = useState(false);
  const openBook = () => setBookOpen(true);

  return (
    <>
      <style>{`
        :root.wf-page { --wf-black:${WF.black}; --wf-dark:${WF.dark}; --wf-cream:${WF.cream}; --wf-paper:${WF.paper}; --wf-sand:${WF.sand}; --wf-white:${WF.white}; --wf-green:${WF.green}; }
        .wf-page { font-family:'Inter',sans-serif; background:${WF.paper}; color:${WF.black}; }
        .wf-page h1,.wf-page h2,.wf-page h3,.wf-page h4 { font-family:'Lora',serif; font-weight:600; letter-spacing:-0.01em; }
        .wf-label { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.6px; text-transform:uppercase; }
        .wf-btn { font-family:'IBM Plex Mono',sans-serif; font-size:13px; font-weight:600; letter-spacing:0.4px; }
        .wf-section { padding: 6rem 0; }
        @media (max-width:768px){ .wf-container{padding:0 1.25rem;} .wf-section{padding:4rem 0;} }
        .wf-hero { background:${WF.black}; color:${WF.cream}; padding:4rem 0 5rem; position:relative; overflow:hidden; }
        .wf-hero h1 { font-size:clamp(2.5rem,5.5vw,4.5rem); line-height:1.05; color:${WF.cream}; }
        .wf-hero p { color:rgba(226,220,207,0.72); font-size:1.125rem; line-height:1.7; max-width:44rem; margin:1.5rem 0 2.5rem; }
        .wf-btn-primary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:${WF.cream}; color:${WF.black}; text-decoration:none; border:none; cursor:pointer; transition:transform .2s, box-shadow .2s; }
        .wf-btn-primary:hover { transform:translateY(-2px); box-shadow:0 10px 30px rgba(226,220,207,0.25); }
        .wf-btn-secondary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:transparent; color:${WF.cream}; text-decoration:none; border:1px solid rgba(226,220,207,0.3); cursor:pointer; transition:background .2s, border-color .2s; }
        .wf-btn-secondary:hover { background:rgba(226,220,207,0.08); border-color:${WF.cream}; }
        .wf-img { width:100%; height:100%; object-fit:cover; border-radius:4px; }
        .wf-overview { display:grid; grid-template-columns:1fr 1fr; gap:3rem; align-items:center; }
        @media (max-width:900px){ .wf-overview{grid-template-columns:1fr;} }
        .wf-overview img { border-radius:4px; aspect-ratio:4/3; object-fit:cover; width:100%; }
        .wf-svc-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1.5rem; margin-top:2.5rem; }
        @media (max-width:900px){ .wf-svc-grid{grid-template-columns:1fr;} }
        .wf-svc-card { background:${WF.white}; border:1px solid rgba(7,3,3,0.08); border-radius:4px; padding:1.75rem; transition:transform .25s, box-shadow .25s; }
        .wf-svc-card:hover { transform:translateY(-4px); box-shadow:0 12px 32px rgba(7,3,3,0.08); }
        .wf-svc-card .icon { font-size:1.75rem; margin-bottom:.75rem; }
        .wf-svc-card h3 { font-size:1.25rem; margin-bottom:.5rem; }
        .wf-svc-card p { color:#5a5a5a; line-height:1.6; font-size:0.9rem; }
        .wf-process { display:grid; grid-template-columns:repeat(4,1fr); gap:1.5rem; margin-top:2.5rem; position:relative; }
        @media (max-width:900px){ .wf-process{grid-template-columns:1fr;} }
        .wf-step { background:${WF.white}; border:1px solid rgba(7,3,3,0.08); border-radius:4px; padding:1.5rem; position:relative; }
        .wf-step .num { font-family:'IBM Plex Mono',sans-serif; font-size:12px; color:${WF.green}; letter-spacing:1px; margin-bottom:.5rem; }
        .wf-step h4 { font-size:1.1rem; margin-bottom:.5rem; }
        .wf-step p { color:#5a5a5a; line-height:1.6; font-size:0.9rem; }
        .wf-step::before { content: ''; position: absolute; top: 50%; left: 100%; width: 30px; height: 30px; border-right: 2px solid rgba(7,3,3,0.3); border-bottom: 2px solid rgba(7,3,3,0.3); transform: rotate(45deg); animation: arrowIn 0.8s cubic-bezier(0.22,1,0.36,1) both; }
        .wf-step:first-child::before { display: none; }
        @keyframes arrowIn { from { opacity: 0; transform: rotate(45deg) translateX(-20px); } to { opacity: 1; transform: rotate(45deg) translateX(0); } }
        .wf-related { display:flex; gap:.75rem; justify-content:center; flex-wrap:wrap; margin-top:2rem; }
        .wf-related a { padding:.6rem 1.25rem; border:1px solid rgba(7,3,3,0.15); border-radius:4px; text-decoration:none; color:${WF.black}; font-family:'IBM Plex Mono',sans-serif; font-size:12px; font-weight:600; transition:background .2s, border-color .2s; }
        .wf-related a:hover { background:${WF.black}; color:${WF.cream}; border-color:${WF.black}; }
        .wf-cta { background:${WF.black}; color:${WF.cream}; padding:6rem 0; text-align:center; }
        .wf-cta h2 { font-size:clamp(2rem,4vw,3.25rem); color:${WF.cream}; margin-bottom:1rem; }
        .wf-cta p { color:rgba(226,220,207,0.65); max-width:36rem; margin:0 auto 2rem; line-height:1.7; }
      `}</style>

      <div className="wf-page">
        <ScrollReveal />
        <Navbar onBookClick={openBook} />
        <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

        {/* Hero */}
        <section className="wf-hero" style={heroBgImage ? { backgroundImage: `url(${clImg(heroBgImage, 1600)})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', position: 'relative' } : undefined}>
          {heroBgImage && <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,3,3,0.72), rgba(7,3,3,0.88))', zIndex: 0 }} />}
          <div className="wf-container" style={heroBgImage ? { position: 'relative', zIndex: 1 } : undefined}>
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: '1.5rem' }}>{badge}</span>
            <h1>{heroTitle} <em style={{ fontStyle: 'italic', color: WF.cream }}>{heroEm}</em></h1>
            <p>{heroDesc}</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button onClick={openBook} className="wf-btn wf-btn-primary">Start A Project →</button>
              <Link href="/contact" className="wf-btn wf-btn-secondary">Get A Quote</Link>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="wf-section" style={{ background: WF.paper }}>
          <div className="wf-container">
            <div className="wf-overview">
              <div>
                <span className="wf-label" style={{ color: WF.green }}>What We Do</span>
                <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem', marginBottom: '1rem' }}>{heroTitle} <em style={{ fontStyle: 'italic' }}>{heroEm}</em></h2>
                <p style={{ color: '#5a5a5a', lineHeight: 1.7, marginBottom: '1.5rem' }}>{overview}</p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <button onClick={openBook} className="wf-btn wf-btn-primary">Start A Project →</button>
                  <Link href="/contact" className="wf-btn" style={{ color: WF.black, textDecoration: 'none', borderBottom: `1px solid ${WF.black}`, paddingBottom: 2 }}>Get A Quote</Link>
                </div>
              </div>
              <div><Image src={heroImg} alt={heroTitle} className="wf-img" width={1200} height={800} /></div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="wf-section" style={{ background: WF.sand }}>
          <div className="wf-container">
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="wf-label" style={{ color: WF.green }}>What's Included</span>
              <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem' }}>Our <em style={{ fontStyle: 'italic' }}>{heroEm} Services</em></h2>
            </div>
            <div className="wf-svc-grid">
              {services.map((svc, i) => (
                <div key={i} className="wf-svc-card">
                  <div className="icon">{svc.icon}</div>
                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="wf-section" style={{ background: WF.paper }}>
          <div className="wf-container">
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <span className="wf-label" style={{ color: WF.green }}>How We Work</span>
              <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem' }}>Our <em style={{ fontStyle: 'italic' }}>Process</em></h2>
            </div>
            <div className="wf-process">
              {process.map((step, i) => (
                <div key={i} className="wf-step">
                  <div className="num">{step.num}</div>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {showBrandingGallery && <BrandingGallery />}

        {/* Related */}
        {relatedLinks.length > 0 && (
          <section className="wf-section" style={{ background: WF.sand, paddingTop: '4rem', paddingBottom: '4rem' }}>
            <div className="wf-container">
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <span className="wf-label" style={{ color: WF.green }}>Explore More</span>
                <h3 style={{ fontFamily: "'Lora', serif", fontSize: '1.75rem', marginTop: '0.75rem' }}>Related <em style={{ fontStyle: 'italic', color: WF.green }}>Services</em></h3>
              </div>
              <div className="wf-related">
                {relatedLinks.map((link, i) => (
                  <Link key={i} href={link.href}>{link.label}</Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="wf-cta">
          <div className="wf-container">
            <h2>{ctaTitle}</h2>
            <p>{ctaDesc}</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={openBook} className="wf-btn wf-btn-primary">Book A Free Consultation</button>
              <Link href="/solutions" className="wf-btn wf-btn-secondary">View All Solutions</Link>
            </div>
          </div>
        </section>

        <ChatPanel />
        <Footer onBookClick={openBook} />
      </div>
    </>
  );
}
