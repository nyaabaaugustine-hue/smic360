'use client';

import React, { useState } from 'react';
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

export default function SolutionsPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const openBook = () => setBookOpen(true);

  const pillars = [
    {
      num: 'I',
      tag: 'Advertising & Marketing',
      title: 'Advertising & Marketing',
      sub: 'Laying the Foundation for Brand Power & Market Dominance',
      desc: 'We provide a comprehensive ecosystem of creative and strategic services designed to build powerful, memorable brands that achieve sustainable growth.',
      items: [
        { title: 'Strategy & Advisory', desc: 'We define your path to success through brand positioning, market entry strategies, and data-informed business advisory.' },
        { title: 'Branding & Creative', desc: 'Our team crafts compelling corporate identities and visual communication designs that resonate across digital and traditional platforms.' },
        { title: 'Campaign Execution', desc: 'We bring ideas to life through integrated marketing, leveraging social media, search, and high-impact experiential activations.' },
        { title: 'Media & Production', desc: 'We maximize your reach through expert media buying, out-of-home (OOH) execution, and high-quality print management.' },
      ],
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777114247/kkkl_nhdczf.avif',
      href: '/solutions/marketing',
      cta: { label: 'Book A Consultation →', href: null },
    },
    {
      num: 'II',
      tag: 'Real Estate Development',
      title: 'Real Estate Development',
      sub: 'Transforming Potential into Premium Assets',
      desc: 'Our real estate division focuses on the full lifecycle of property development and asset management, ensuring architectural excellence and maximum investment value.',
      items: [
        { title: 'Property Development & Strategic Sales', desc: 'We manage everything from land acquisition and project feasibility to the construction of modern residential and commercial complexes.' },
        { title: 'Property Leasing & Asset Management', desc: 'We specialize in the curation of premium rental portfolios, including furnished apartments and executive stays.' },
        { title: 'Operational Excellence', desc: 'Our services include rigorous tenant screening, lease administration, and proactive maintenance to preserve long-term asset value.' },
        { title: 'Hospitality Services', desc: 'We provide concierge-level support for short-term rentals and guest services.' },
      ],
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777111208/WhatsApp-Image-2025-08-18-at-14.16.35_e93040d9l_gwfnmu.jpg',
      href: '/solutions/real-estate',
      cta: { label: '🏡 The Phoenix Enclave →', href: '/the-phoenix-enclave' },
    },
    {
      num: 'III',
      tag: 'Procurement & Supply Solutions',
      title: 'Procurement & Supply Solutions',
      sub: 'Streamlining Global Sourcing with Precision and Reliability',
      desc: 'We act as your dedicated sourcing partner, simplifying complex supply chains to deliver high-quality materials and equipment at competitive prices.',
      items: [
        { title: 'Strategic Sourcing & Cost Efficiency', desc: 'Leverage our extensive network to secure the best suppliers and negotiate competitive pricing, reducing your operational costs.' },
        { title: 'Quality & Reliability', desc: 'We prioritize stringent quality assurance and coordinate complex logistics to ensure every item is delivered on time and to specification.' },
        { title: 'Diverse Sourcing Capabilities', desc: 'Industrial & Commercial (machinery, tools, PPE); Construction Materials (cement, steel, roofing, electrical); Bulk Commodities (industrial and edible salt); Household & Specialized Items (appliances, custom-order products).' },
      ],
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777655037/360sm_mqzf0p.png',
      href: '/solutions/procurement',
      cta: { label: 'Request a Quote →', href: null },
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
        .sol-anim-label { animation: solLabelIn 0.8s cubic-bezier(0.22,1,0.36,1) 0.35s both; }
        .sol-line { display: block; overflow: hidden; padding-bottom: 0.12em; margin-bottom: -0.12em; }
        .sol-line-in { display: inline-block; animation: solLineUp 1s cubic-bezier(0.22,1,0.36,1) 0.45s both; }
        .sol-fade { animation: solFadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both; animation-delay: var(--d, 0.68s); }
        @keyframes solLabelIn { from { opacity: 0; letter-spacing: 3.4px; transform: translateY(6px); } to { opacity: 1; letter-spacing: 1.6px; transform: none; } }
        @keyframes solLineUp { from { opacity: 0; transform: translateY(115%); } to { opacity: 1; transform: translateY(0); } }
        @keyframes solFadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .sol-anim-label, .sol-line-in, .sol-fade { animation: none !important; opacity: 1 !important; transform: none !important; } }
        .wf-btn-primary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:${WF.cream}; color:${WF.black}; text-decoration:none; border:none; cursor:pointer; transition:transform .2s, box-shadow .2s; }
        .wf-btn-primary:hover { transform:translateY(-2px); box-shadow:0 10px 30px rgba(226,220,207,0.25); }
        .wf-btn-secondary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:transparent; color:${WF.cream}; text-decoration:none; border:1px solid rgba(226,220,207,0.3); cursor:pointer; transition:background .2s, border-color .2s; }
        .wf-btn-secondary:hover { background:rgba(226,220,207,0.08); border-color:${WF.cream}; }
        .wf-img { width:100%; height:100%; object-fit:cover; border-radius:4px; }
        .wf-pillar { display:grid; grid-template-columns:1fr 1fr; gap:2rem; align-items:center; padding:2.5rem 0; border-bottom:1px solid rgba(7,3,3,0.08); }
        .wf-pillar:last-child { border-bottom:none; }
        @media (max-width:900px){ .wf-pillar{grid-template-columns:1fr;} }
        .wf-pillar img { border-radius:4px; aspect-ratio:4/3; object-fit:cover; width:100%; }
        .wf-pillar h3 { font-size:1.75rem; margin-bottom:.5rem; }
        .wf-pillar .sub { color:${WF.green}; font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.2px; text-transform:uppercase; margin-bottom:.75rem; }
        .wf-pillar p { color:#5a5a5a; line-height:1.7; margin-bottom:1rem; font-size:0.95rem; }
        .wf-pillar ul { list-style:none; padding:0; margin:1rem 0; }
        .wf-pillar li { margin-bottom:.6rem; font-size:0.9rem; color:#5a5a5a; line-height:1.6; }
        .wf-pillar li strong { color:${WF.black}; }
        .wf-cta { background:${WF.black}; color:${WF.cream}; padding:6rem 0; text-align:center; }
        .wf-cta h2 { font-size:clamp(2rem,4vw,3.25rem); color:${WF.cream}; margin-bottom:1rem; }
        .wf-cta p { color:rgba(226,220,207,0.65); max-width:36rem; margin:0 auto 2rem; line-height:1.7; }
      `}</style>

      <div className="wf-page">
        <ScrollReveal />
        <Navbar onBookClick={openBook} />
        <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Service', name: 'SMIC360 Solutions', provider: { '@type': 'Organization', name: 'SMIC360 Limited' }, areaServed: 'Ghana', serviceType: ['Advertising & Marketing', 'Real Estate Development', 'Procurement & Supply'] }) }} />

        {/* Hero */}
        <section className="wf-hero" style={{ backgroundImage: `url(${clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778496968/xcz_o35zcw.jpg', 1600)})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,3,3,0.72), rgba(7,3,3,0.88))', zIndex: 0 }} />
          <div className="wf-container" style={{ position: 'relative', zIndex: 1 }}>
            <span className="wf-label hero-anim-label" style={{ color: WF.green, display: 'block', marginBottom: '1.5rem' }}>
              Our Expertise
            </span>
            <h1>
              <span className="hero-line"><span className="hero-line-in">Our Core Solutions: A Fully Integrated 360°{' '}<em style={{ fontStyle: 'italic', color: WF.cream }}>Approach</em></span></span>
            </h1>
            <p className="sol-fade" style={{ '--d': '0.68s' } as React.CSSProperties}>
              At SMIC360, we drive growth by aligning strategy with execution across three critical
              business pillars. We eliminate fragmentation by providing seamless, results-driven
              experiences across the entire value chain.
            </p>
            <div className="sol-fade" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', '--d': '0.8s' } as React.CSSProperties}>
              <button onClick={openBook} className="wf-btn wf-btn-primary">
                Book a free call
              </button>
              <Link href="/contact" className="wf-btn wf-btn-secondary">
                Get in touch
              </Link>
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="wf-section" style={{ background: WF.paper }}>
          <div className="wf-container">
            {pillars.map((p, i) => (
              <div key={i} className="wf-pillar">
                <div style={{ order: i % 2 === 1 ? 2 : 1 }}>
                  <Image src={p.img} alt={p.title} width={1200} height={800} style={{ width: '100%', height: 'auto', display: 'block' }} />
                </div>
                <div style={{ order: i % 2 === 1 ? 1 : 2 }}>
                  <div className="sub">Division {p.num} · {p.tag}</div>
                  <h3><Link href={p.href} style={{ color: 'inherit', textDecoration: 'none' }}>{p.title} →</Link></h3>
                  <p style={{ fontStyle: 'italic', color: WF.green, fontWeight: 500 }}>{p.sub}</p>
                  <p>{p.desc}</p>
                  <ul>
                    {p.items.map((it, j) => (
                      <li key={j}>
                        <strong>{it.title}:</strong> {it.desc}
                      </li>
                    ))}
                  </ul>
                  {p.cta.href ? (
                    <Link href={p.cta.href} className="wf-btn" style={{ color: WF.black, textDecoration: 'none', borderBottom: `1px solid ${WF.black}`, paddingBottom: 2 }}>
                      {p.cta.label}
                    </Link>
                  ) : (
                    <button onClick={openBook} className="wf-btn" style={{ background: 'transparent', border: 'none', color: WF.black, borderBottom: `1px solid ${WF.black}`, paddingBottom: 2, cursor: 'pointer', padding: 0 }}>
                      {p.cta.label}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="wf-cta">
          <div className="wf-container">
            <h2>Ready to work with SMIC360?</h2>
            <p>Whether you need a national advertising campaign, real estate investment guidance, or a procurement solution — our team is ready to assess your needs and deliver results.</p>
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
