'use client';

import React, { useState, useEffect } from 'react';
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

const PAGE_TITLE = 'Portfolio | SMIC360 Limited';
const PAGE_DESC =
  'Explore SMIC360 portfolio of completed projects across marketing, real estate development, and procurement in Ghana.';

type Project = {
  img: string;
  alt: string;
  category: 'Marketing' | 'Real Estate' | 'Procurement';
  badge: string;
  title: string;
  desc: string;
  result: string;
  resultLabel: string;
  tags: string[];
  meta: { label: string; val: string }[];
  fullDesc: string;
  galleryImages?: string[];
};

const allProjects: Project[] = [
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778064099/impex_iq2pho.jpg',
    alt: 'Sigma Air Conditioners Brand Launch',
    category: 'Marketing',
    badge: 'Brand Launch',
    title: 'Sigma Air Conditioners Brand Launch',
    desc: 'Multi-channel brand awareness campaign launching Sigma Air Conditioners into the Ghanaian HVAC market as a trusted, affordable solution.',
    result: 'New',
    resultLabel: 'Category Entry',
    tags: ['Outdoor', 'Experiential', 'BTL'],
    meta: [
      { label: 'Industry', val: 'Consumer Goods' },
      { label: 'Client', val: 'Platinum Impex' },
      { label: 'Channels', val: 'OOH · BTL · Events' },
    ],
    fullDesc: `Platinum Impex — widely known for Sigma gas cylinders — expanded into air conditioning under the Sigma brand. The challenge was extending an existing brand into a new, competitive HVAC category dominated by established foreign players.\n\nSMIC360 developed a multi-channel campaign to introduce Sigma Air Conditioners to the Ghanaian market. Our strategy focused on transferring brand equity from the trusted Sigma cylinder range, with messaging built around reliability, affordability, and suitability for local conditions.\n\nExecution spanned high-impact billboard placements in key commercial and residential zones, below-the-line distribution of flyers and dealer support materials, and product activation events with live demonstrations for homeowners, retailers, and HVAC installers.\n\nThe campaign successfully increased brand awareness across retail and commercial segments, improved distributor confidence, and established Sigma Air Conditioners as a competitive player in Ghana's HVAC market.`,
    galleryImages: [
      'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778064214/bvbh_uvjd3u.jpg',
      'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778064277/lyy_nplxba.jpg',
    ],
  },
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777196963/1_j6fe4u.jpg',
    alt: 'Phoenix Enclave Phase 1',
    category: 'Real Estate',
    badge: 'Development',
    title: 'Phoenix Enclave Phase 1',
    desc: 'Delivery of our flagship gated community featuring 24 premium residential units and full infrastructure.',
    result: '24',
    resultLabel: 'Units Delivered',
    tags: ['Gated Community', 'Accra', 'Residential'],
    meta: [
      { label: 'Units', val: '24 Homes' },
      { label: 'Status', val: 'Completed' },
      { label: 'Location', val: 'Spintex, Accra' },
    ],
    fullDesc:
      'The Phoenix Enclave Phase 1 is our flagship residential development in Community 20, Lashibi, off Spintex Road. We delivered 24 premium 3 and 4-bedroom homes with 24/7 security, landscaped gardens, and reliable utilities. All units were sold and occupied within 8 months of completion.',
  },
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778066996/ukku_ysry0p.jpg',
    alt: 'Haiflow SAL Luxury Sanitary Brand Launch',
    category: 'Marketing',
    badge: 'Brand Launch',
    title: 'Haiflow S.A.L — Luxury Sanitary Brand Launch',
    desc: 'Full 360° market entry and brand positioning strategy for a premium sanitary ware provider representing Grohe and Villeroy & Boch in Ghana.',
    result: 'Premium',
    resultLabel: 'Positioning',
    tags: ['Luxury', 'Experiential', 'BTL'],
    meta: [
      { label: 'Client', val: 'Haiflow S.A.L' },
      { label: 'Sector', val: 'Sanitary Ware' },
      { label: 'Outcome', val: 'Premium Positioning' },
    ],
    fullDesc: `Haiflow S.A.L entered the Ghanaian market as a new player in the sanitary ware industry, offering premium product lines from globally recognised brands such as Grohe and Villeroy & Boch. SMIC360 was engaged to lead the market entry strategy and position Haiflow as a luxury provider of high-quality sanitary solutions.\n\nThe market presented a unique challenge — it was largely price-sensitive, saturated with lower-cost alternatives, and driven by familiarity rather than product quality. The core problem: how do you introduce a new entrant and justify premium pricing in a market dominated by cheaper options?\n\nSMIC360 developed a 360° brand positioning and market penetration strategy focused on visibility, experience, and authority. Traditional media including newspaper and outdoor advertising built credibility. Experiential BTL activity centred on a curated showroom launch and exclusive brand events targeting architects, developers, and high-end clients. The CEO was strategically positioned as an industry voice, elevating Haiflow from a seller to a recognised authority.\n\nHaiflow successfully established itself as a premium brand — achieving strong recognition among high-end audiences, clear differentiation from lower-cost competitors, and growing into a respected name in Ghana's premium sanitary ware market.`,
    galleryImages: [
      'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778067001/fgfg_aqodp9.jpg',
      'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778067000/8kkl_qm326y.jpg',
    ],
  },
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777114247/kkkl_nhdczf.avif',
    alt: 'Media Buying Campaign',
    category: 'Marketing',
    badge: 'Media Buying',
    title: 'Multi-Channel Media Campaign',
    desc: 'Multi-channel media buying and placement across TV, digital, and outdoor for a major financial institution.',
    result: '2.1M',
    resultLabel: 'Impressions',
    tags: ['TV', 'Digital', 'OOH'],
    meta: [
      { label: 'Client', val: 'Financial Institution' },
      { label: 'Channels', val: 'TV · Digital · OOH' },
      { label: 'Reach', val: '2.1M Impressions' },
    ],
    fullDesc:
      'A comprehensive media buying and planning engagement for a major financial institution. We negotiated rates across TV, radio, digital, and outdoor, achieving 2.1M impressions within budget while reducing cost-per-thousand by 23% versus the client\'s previous agency.',
  },
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777196963/1_j6fe4u.jpg',
    alt: 'Cummins Ghana Market Entry',
    category: 'Marketing',
    badge: 'Market Entry',
    title: 'Cummins Ghana — Market Entry & Brand Establishment',
    desc: '360° brand visibility and activation strategy that transitioned Cummins from a low-visibility entrant to a recognised power solutions brand in Ghana.',
    result: '360°',
    resultLabel: 'Brand Rollout',
    tags: ['B2B', 'Activation', 'PR'],
    meta: [
      { label: 'Client', val: 'Cummins Ghana' },
      { label: 'Sector', val: 'Power Solutions' },
      { label: 'Approach', val: 'Full Brand Rollout' },
    ],
    fullDesc:
      'Cummins Ghana entered the market with strong products but low brand visibility. SMIC360 developed a 360° brand establishment strategy spanning PR, outdoor advertising, digital campaigns, and stakeholder activation events. Within 12 months, brand recall improved significantly and Cummins became a recognised name in Ghana\'s power solutions sector.',
  },
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778066996/ukku_ysry0p.jpg',
    alt: 'Office Furniture & IT Procurement',
    category: 'Procurement',
    badge: 'Procurement',
    title: 'Office Furniture & IT Equipment Supply',
    desc: 'Managed complete procurement and installation of office furniture and IT infrastructure for a corporate fit-out.',
    result: '19%',
    resultLabel: 'Cost Saving',
    tags: ['Logistics', 'Office', 'Accra'],
    meta: [
      { label: 'Service', val: 'Integrated Supply' },
      { label: 'Saving', val: '19% vs Budget' },
      { label: 'Status', val: 'Delivered' },
    ],
    fullDesc:
      'Moonlight Shipping required a reliable procurement partner for their Accra office expansion covering IT infrastructure, office furniture, branded consumables, and operational equipment. By bundling across our pre-vetted vendor network, we achieved 19% savings against their original budget while cutting lead time by 3 weeks.',
  },
];

const CATS = ['All', 'Marketing', 'Real Estate', 'Procurement'] as const;

export default function PortfolioPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [active, setActive] = useState<(typeof CATS)[number]>('All');
  const [modal, setModal] = useState<Project | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!modal) {
      document.documentElement.style.overflow = '';
      document.documentElement.style.paddingRight = '';
      return;
    }
    const w = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.paddingRight = w + 'px';
    return () => {
      document.documentElement.style.overflow = '';
      document.documentElement.style.paddingRight = '';
    };
  }, [modal]);

  const catCount = (c: string) =>
    c === 'All' ? allProjects.length : allProjects.filter((p) => p.category === c).length;
  const filtered =
    active === 'All' ? allProjects : allProjects.filter((p) => p.category === active);

  return (
    <div className="wf-page">
      <ScrollReveal />
      <Navbar onBookClick={() => setBookOpen(true)} />
      <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

      {/* Hero */}
      <section className="wf-hero">
        <div className="wf-container" style={{ position: 'relative', zIndex: 2 }}>
          <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 16 }}>
            Our Work
          </span>
          <h1>
            Proven <em style={{ fontStyle: 'italic', color: WF.cream }}>Excellence</em>
          </h1>
          <p>A showcase of integrated results across marketing, real estate, and procurement.</p>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: WF.dark, padding: '56px 0' }}>
        <div className="wf-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20, textAlign: 'center' }}>
            {[
              { num: '150', suf: '+', label: 'Projects Delivered', sub: 'Across all divisions' },
              { num: '80', suf: '+', label: 'Happy Clients', sub: 'Ghana & West Africa' },
              { num: '10', suf: '+', label: 'Years of Excellence', sub: 'Founded 2006' },
              { num: '3', suf: '', label: 'Core Divisions', sub: 'Marketing · RE · Procurement' },
            ].map((s, i) => (
              <div
                key={i}
                style={{
                  padding: 16,
                  borderRadius: 8,
                  border: '1px solid rgba(226,220,207,0.09)',
                  background: 'rgba(226,220,207,0.04)',
                }}
              >
                <div style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(32px,3.5vw,48px)', fontWeight: 600, color: WF.cream, lineHeight: 1 }}>
                  {s.num}
                  <span style={{ color: WF.green }}>{s.suf}</span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(226,220,207,0.65)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: 8 }}>
                  {s.label}
                </div>
                <div style={{ fontSize: 11, color: 'rgba(226,220,207,0.32)', marginTop: 4 }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio grid */}
      <section className="wf-section" style={{ background: WF.paper }}>
        <div className="wf-container">
          {/* Filter tabs */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 44 }}>
            {CATS.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                style={{
                  fontFamily: "'IBM Plex Mono', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: '0.4px',
                  padding: '10px 20px',
                  borderRadius: 40,
                  border: `2px solid ${active === cat ? 'transparent' : 'rgba(7,3,3,0.12)'}`,
                  background: active === cat ? WF.black : 'transparent',
                  color: active === cat ? WF.cream : WF.black,
                  cursor: 'pointer',
                  transition: 'all 0.22s',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                {cat}
                <span style={{ fontSize: 11, background: active === cat ? 'rgba(226,220,207,0.18)' : 'rgba(7,3,3,0.08)', borderRadius: 20, padding: '2px 7px', fontWeight: 800 }}>
                  {catCount(cat)}
                </span>
              </button>
            ))}
          </div>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 26 }}>
            {filtered.map((p, i) => (
              <div
                key={i}
                onClick={() => setModal(p)}
                style={{
                  background: WF.white,
                  borderRadius: 8,
                  overflow: 'hidden',
                  border: '1px solid rgba(7,3,3,0.08)',
                  cursor: 'pointer',
                  transition: 'transform 0.32s cubic-bezier(.16,1,.3,1), box-shadow 0.32s',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = 'translateY(-8px)';
                  el.style.boxShadow = '0 24px 48px rgba(7,3,3,0.12)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = 'none';
                  el.style.boxShadow = 'none';
                }}
              >
                <div style={{ position: 'relative', height: 200, overflow: 'hidden', flexShrink: 0 }} onMouseEnter={(e) => { const img = (e.currentTarget as HTMLDivElement).querySelector('img'); if (img) (img as HTMLImageElement).style.transform = 'scale(1.08)'; }} onMouseLeave={(e) => { const img = (e.currentTarget as HTMLDivElement).querySelector('img'); if (img) (img as HTMLImageElement).style.transform = 'none'; }}>
                  <Image
                    src={clImg(p.img, 800)}
                    alt={p.alt}
                    width={1200}
                    height={400}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.55s ease', display: 'block' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(7,3,3,0.6) 0%, transparent 55%)' }} />
                  <span
                    style={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      fontSize: 9.5,
                      fontWeight: 800,
                      letterSpacing: 1.5,
                      textTransform: 'uppercase',
                      padding: '4px 12px',
                      borderRadius: 20,
                      background: WF.green,
                      color: WF.black,
                    }}
                  >
                    {p.badge}
                  </span>
                  <div style={{ position: 'absolute', bottom: 12, left: 16 }}>
                    <div style={{ fontFamily: "'Lora', serif", fontSize: 24, fontWeight: 600, color: WF.cream, lineHeight: 1, textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
                      {p.result}
                    </div>
                    <div style={{ fontSize: 10, color: 'rgba(226,220,207,0.65)', fontWeight: 600, letterSpacing: '0.5px' }}>
                      {p.resultLabel}
                    </div>
                  </div>
                </div>
                <div style={{ padding: '20px 22px', flex: 1, display: 'flex', flexDirection: 'column', borderTop: `3px solid ${WF.green}` }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: WF.green, marginBottom: 8 }}>
                    {p.category}
                  </div>
                  <h3 style={{ fontFamily: "'Lora', serif", fontSize: 17, fontWeight: 600, color: WF.black, lineHeight: 1.22, marginBottom: 8, transition: 'color 0.22s' }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: 13, color: 'rgba(7,3,3,0.55)', lineHeight: 1.68, flex: 1 }}>
                    {p.desc}
                  </p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 14 }}>
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: 10.5,
                          fontWeight: 600,
                          padding: '4px 10px',
                          borderRadius: 20,
                          background: WF.paper,
                          border: '1px solid rgba(7,3,3,0.1)',
                          color: 'rgba(7,3,3,0.55)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, paddingTop: 14, borderTop: '1px solid rgba(7,3,3,0.1)' }}>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: WF.black, display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: "'IBM Plex Mono', sans-serif", letterSpacing: '0.4px' }}>
                      View Details →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: WF.dark, padding: '80px 0' }}>
        <div className="wf-container" style={{ maxWidth: '48rem', textAlign: 'center' }}>
          <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: 12 }}>
            Ready to Start?
          </span>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3.5vw,2.5rem)', fontWeight: 600, color: WF.cream, lineHeight: 1.1, marginBottom: 16 }}>
            Let's Build Your <em style={{ fontStyle: 'italic', color: WF.green }}>Success Story</em>
          </h2>
          <p style={{ color: 'rgba(226,220,207,0.55)', fontSize: 15, marginBottom: 28, lineHeight: 1.7 }}>
            Join 80+ businesses across Ghana who have trusted SMIC360 to deliver exceptional results.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => setBookOpen(true)}
              style={{
                fontFamily: "'IBM Plex Mono', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.4px',
                padding: '13px 30px',
                background: WF.cream,
                color: WF.black,
                border: 'none',
                borderRadius: 4,
                cursor: 'pointer',
              }}
            >
              Book Free Consultation
            </button>
            <Link
              href="/portfolio"
              style={{
                fontFamily: "'IBM Plex Mono', sans-serif",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.4px',
                padding: '13px 30px',
                background: 'transparent',
                color: WF.cream,
                border: `1px solid ${WF.cream}`,
                borderRadius: 4,
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              See All Work
            </Link>
          </div>
        </div>
      </section>

      <Footer onBookClick={() => setBookOpen(true)} />
      <ChatPanel />

      {/* Project Detail Modal */}
      {mounted && modal && createPortal(
        <div
          onClick={(e) => { if (e.target === e.currentTarget) setModal(null); }}
          style={{ position: 'fixed', inset: 0, background: 'rgba(7,3,3,0.9)', backdropFilter: 'blur(4px)', zIndex: 9999, overflowY: 'auto', padding: '40px 20px' }}
        >
          <div style={{ maxWidth: 720, margin: '0 auto', background: WF.paper, borderRadius: 8, overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,0.4)' }}>
            <div style={{ position: 'relative', height: 260, overflow: 'hidden' }}>
              <Image width={1200} height={520} src={clImg(modal.img, 1200)} alt={modal.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <button
                onClick={() => setModal(null)}
                style={{ position: 'absolute', top: 16, right: 16, width: 36, height: 36, borderRadius: '50%', background: 'rgba(7,3,3,0.6)', color: WF.cream, border: 'none', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                ✕
              </button>
              <div style={{ position: 'absolute', bottom: 16, left: 24 }}>
                <span style={{ background: WF.green, color: WF.black, fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: 1 }}>
                  {modal.badge}
                </span>
              </div>
            </div>
            <div style={{ padding: '28px 32px 36px' }}>
              <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'rgba(7,3,3,0.55)', marginBottom: 14, alignItems: 'center', flexWrap: 'wrap' }}>
                {modal.meta.map((m) => (
                  <span key={m.label} style={{ display: 'flex', gap: 4 }}>
                    <strong style={{ color: WF.black }}>{m.label}:</strong> {m.val}
                  </span>
                ))}
              </div>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(20px,3vw,28px)', fontWeight: 600, color: WF.black, lineHeight: 1.2, marginBottom: 20 }}>
                {modal.title}
              </h2>
              <div style={{ fontSize: 15.5, color: 'rgba(7,3,3,0.55)', lineHeight: 1.82, whiteSpace: 'pre-line' }}>
                {modal.fullDesc.split('\n\n').map((para, i) => (
                  <span key={i} style={{ display: 'block', marginBottom: i < modal.fullDesc.split('\n\n').length - 1 ? 14 : 0 }}>
                    {para}
                  </span>
                ))}
              </div>
              {modal.galleryImages && modal.galleryImages.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10, marginTop: 20 }}>
                  {modal.galleryImages.map((src, i) => (
                    <Image width={600} height={160} key={i} src={clImg(src, 600)} alt={`${modal.title} ${i + 1}`} style={{ width: '100%', borderRadius: 8, objectFit: 'cover', height: 160, display: 'block' }} />
                  ))}
                </div>
              )}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 20 }}>
                {modal.tags.map((t) => (
                  <span key={t} style={{ fontSize: 11, fontWeight: 600, padding: '5px 12px', borderRadius: 20, background: WF.paper, border: '1px solid rgba(7,3,3,0.1)', color: 'rgba(7,3,3,0.55)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ padding: '16px 32px 24px', borderTop: '1px solid rgba(7,3,3,0.1)', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                onClick={() => { setModal(null); setBookOpen(true); }}
                style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '12px 24px', background: WF.black, color: WF.cream, border: 'none', borderRadius: 4, cursor: 'pointer' }}
              >
                Start a Similar Project
              </button>
              <button
                onClick={() => setModal(null)}
                style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: '0.4px', padding: '12px 24px', background: 'transparent', color: WF.black, border: `1px solid ${WF.black}`, borderRadius: 4, cursor: 'pointer' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
