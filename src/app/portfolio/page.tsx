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
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778067563/download_1_du3rfn.jpg',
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
    img: 'https://www.codebuff.com/api/v1/generate-image/d5646653-48f5-4085-9f15-3b65c13ff78c.jpg',
    alt: 'Cummins Ghana Power Solutions',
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      document.documentElement.style.paddingRight = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modal]);

  const catCount = (c: string) =>
    c === 'All' ? allProjects.length : allProjects.filter((p) => p.category === c).length;
  const filtered =
    active === 'All' ? allProjects : allProjects.filter((p) => p.category === active);

  return (
    <div className="wf-page">
      <style>{`
        .pf-container { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem; }
        @media (max-width: 768px) { .pf-container { padding: 0 1.25rem; } }
        .pf-label { font-family: 'Geist', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 1.6px; text-transform: uppercase; }

        /* ── Hero ── */
        .pf-hero { position: relative; overflow: hidden; background: ${WF.black}; color: ${WF.cream}; padding: 10.5rem 0 5.5rem; }
        .pf-hero-bg { position: absolute; inset: 0; background-size: cover; background-position: center 35%; background-repeat: no-repeat; transform: scale(1.03); }
        .pf-hero-shade { position: absolute; inset: 0; z-index: 1; background: linear-gradient(105deg, rgba(7,3,3,0.9) 0%, rgba(7,3,3,0.72) 45%, rgba(7,3,3,0.36) 100%); pointer-events: none; }
        .pf-hero::before { content: ""; position: absolute; z-index: 2; width: 640px; height: 640px; right: -180px; top: -220px; border-radius: 50%; background: radial-gradient(circle, rgba(76,224,167,0.2), transparent 68%); pointer-events: none; }
        .pf-hero::after { content: ""; position: absolute; z-index: 2; left: 0; right: 0; bottom: 0; height: 50%; background: linear-gradient(180deg, transparent, rgba(255,255,255,0.025)); pointer-events: none; }
        .pf-hero-inner { position: relative; z-index: 3; max-width: 820px; }
        .pf-hero h1 { font-family: 'Lora', serif; font-size: clamp(2.6rem, 6vw, 4.75rem); font-weight: 600; line-height: 1.04; letter-spacing: -0.015em; color: ${WF.cream}; margin: 1.1rem 0 0; }
        .pf-hero h1 em { font-style: italic; color: ${WF.green}; }
        .pf-hero p { color: rgba(226,220,207,0.72); font-size: 1.125rem; line-height: 1.75; max-width: 38rem; margin-top: 1.5rem; }
        @media (max-width: 768px) { .pf-hero { padding: 8.5rem 0 4rem; } .pf-hero p { font-size: 1rem; } .pf-hero-shade { background: linear-gradient(180deg, rgba(7,3,3,0.9) 0%, rgba(7,3,3,0.78) 55%, rgba(7,3,3,0.62) 100%); } }
        /* Hero text entrance */
        .hero-anim-label { animation: heroLabelIn 0.8s cubic-bezier(0.22,1,0.36,1) 0.35s both; }
        .pf-line { display: block; overflow: hidden; padding-bottom: 0.12em; margin-bottom: -0.12em; }
        .hero-line-in { display: inline-block; animation: heroLineUp 1s cubic-bezier(0.22,1,0.36,1) 0.45s both; }
        .hero-fade { animation: heroFadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both; animation-delay: var(--d, 0.66s); }
        @keyframes heroLabelIn { from { opacity:0; letter-spacing:3.4px; transform:translateY(6px); } to { opacity:1; letter-spacing:1.6px; transform:none; } }
        @keyframes heroLineUp { from { opacity:0; transform:translateY(115%); } to { opacity:1; transform:translateY(0); } }
        @keyframes heroFadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
        @media (prefers-reduced-motion: reduce) { .hero-anim-label, .hero-line-in, .hero-fade { animation: none !important; opacity: 1 !important; transform: none !important; } }

        /* ── Stats ── */
        .pf-stats { background: ${WF.dark}; padding: 4.25rem 0 4.5rem; border-top: 1px solid rgba(226,220,207,0.07); }
        .pf-stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; }
        @media (max-width: 900px) { .pf-stats-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 420px) { .pf-stats-grid { gap: 0.85rem; } }
        .pf-stat { text-align: center; padding: 1.9rem 1rem 1.7rem; border-radius: 14px; border: 1px solid rgba(226,220,207,0.1); background: rgba(226,220,207,0.035); transition: transform .3s cubic-bezier(0.22,1,0.36,1), border-color .3s ease; }
        .pf-stat:hover { transform: translateY(-4px); border-color: rgba(76,224,167,0.35); }
        .pf-stat-num { font-family: 'Lora', serif; font-size: clamp(2.1rem, 3.6vw, 3rem); font-weight: 600; color: ${WF.cream}; line-height: 1; }
        .pf-stat-num span { color: ${WF.green}; }
        .pf-stat-label { font-family: 'Geist', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 1.4px; text-transform: uppercase; color: rgba(226,220,207,0.68); margin-top: 0.85rem; }
        .pf-stat-sub { font-size: 0.78rem; color: rgba(226,220,207,0.36); margin-top: 0.35rem; }
        @media (max-width: 768px) { .pf-stats { padding: 3rem 0 3.25rem; } .pf-stat { padding: 1.4rem 0.75rem 1.25rem; } }

        /* ── Work section ── */
        .pf-work { background: ${WF.paper}; padding: 6rem 0 6.5rem; }
        @media (max-width: 768px) { .pf-work { padding: 3.75rem 0 4.25rem; } }
        .pf-work-head { text-align: center; max-width: 42rem; margin: 0 auto 2.75rem; }
        .pf-work-head .pf-label { color: #0b6b4c; display: block; margin-bottom: 0.9rem; }
        .pf-work-head h2 { font-family: 'Lora', serif; font-size: clamp(1.9rem, 3.6vw, 2.75rem); font-weight: 600; line-height: 1.12; color: ${WF.black}; margin-bottom: 0.9rem; }
        .pf-work-head h2 em { font-style: italic; }
        .pf-work-head p { color: #5a5a5a; font-size: 0.98rem; line-height: 1.75; }

        .pf-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.65rem; margin-bottom: 3rem; }
        @media (max-width: 600px) { .pf-tabs { gap: 0.5rem; margin-bottom: 2rem; } }
        .pf-tab { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.7rem 1.25rem; border-radius: 999px; border: 1px solid rgba(7,3,3,0.14); background: transparent; color: ${WF.black}; font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; font-weight: 600; letter-spacing: 0.3px; cursor: pointer; transition: background .2s ease, color .2s ease, border-color .2s ease, transform .2s ease; }
        .pf-tab:hover { border-color: rgba(7,3,3,0.4); transform: translateY(-1px); }
        .pf-tab:focus-visible { outline: 2px solid #0b6b4c; outline-offset: 2px; }
        .pf-tab.active { background: ${WF.black}; color: ${WF.cream}; border-color: ${WF.black}; }
        .pf-tab-count { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: rgba(7,3,3,0.07); color: inherit; }
        .pf-tab.active .pf-tab-count { background: rgba(226,220,207,0.18); }
        @media (max-width: 420px) { .pf-tab { padding: 0.6rem 0.95rem; font-size: 11.5px; } }

        .pf-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2rem; }
        @media (max-width: 1024px) { .pf-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem; } }
        @media (max-width: 680px) { .pf-grid { grid-template-columns: 1fr; gap: 1.5rem; } }

        .pf-card { display: flex; flex-direction: column; background: ${WF.white}; border: 1px solid rgba(7,3,3,0.08); border-radius: 18px; overflow: hidden; cursor: pointer; text-align: left; padding: 0; transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease, border-color 0.35s ease; }
        .pf-card:hover, .pf-card:focus-visible { transform: translateY(-7px); box-shadow: 0 24px 52px rgba(7,3,3,0.13); border-color: rgba(7,3,3,0.14); outline: none; }
        .pf-card-media { position: relative; height: 220px; overflow: hidden; flex-shrink: 0; background: ${WF.sand}; }
        @media (max-width: 420px) { .pf-card-media { height: 190px; } }
        .pf-card-media img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1s cubic-bezier(0.22,1,0.36,1); }
        .pf-card:hover .pf-card-media img { transform: scale(1.07); }
        .pf-card-media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, rgba(7,3,3,0.68) 0%, rgba(7,3,3,0.05) 55%, transparent); pointer-events: none; }
        .pf-badge { position: absolute; z-index: 1; top: 14px; left: 14px; font-family: 'Geist', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase; padding: 5px 12px; border-radius: 999px; background: rgba(255,255,255,0.92); color: ${WF.black}; backdrop-filter: blur(8px); }
        .pf-result { position: absolute; z-index: 1; left: 18px; bottom: 14px; color: ${WF.cream}; }
        .pf-result strong { display: block; font-family: 'Lora', serif; font-size: 1.75rem; font-weight: 600; line-height: 1; }
        .pf-result span { display: block; margin-top: 4px; font-size: 10.5px; font-weight: 600; letter-spacing: 0.5px; color: rgba(226,220,207,0.78); }
        .pf-card-body { display: flex; flex-direction: column; flex: 1; padding: 1.6rem 1.65rem 1.45rem; border-top: 3px solid ${WF.green}; }
        @media (max-width: 420px) { .pf-card-body { padding: 1.35rem 1.3rem 1.25rem; } }
        .pf-card-cat { font-family: 'Geist', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #0b6b4c; margin-bottom: 0.65rem; }
        .pf-card h3 { font-family: 'Lora', serif; font-size: 1.25rem; font-weight: 600; color: ${WF.black}; line-height: 1.28; margin: 0 0 0.6rem; }
        .pf-card-desc { font-size: 0.93rem; color: #5f5f5f; line-height: 1.72; flex: 1; margin: 0; }
        .pf-card-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 1.1rem; }
        .pf-tag { font-size: 10.5px; font-weight: 600; padding: 4px 11px; border-radius: 999px; background: ${WF.paper}; border: 1px solid rgba(7,3,3,0.1); color: rgba(7,3,3,0.58); }
        .pf-card-foot { display: flex; align-items: center; justify-content: space-between; margin-top: 1.2rem; padding-top: 1rem; border-top: 1px solid rgba(7,3,3,0.09); font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; font-weight: 600; letter-spacing: 0.3px; color: ${WF.black}; }
        .pf-card-foot span:last-child { transition: transform 0.25s ease; }
        .pf-card:hover .pf-card-foot span:last-child { transform: translateX(4px); }

        /* ── CTA ── */
        .pf-cta { position: relative; overflow: hidden; background: ${WF.black}; padding: 6rem 0; text-align: center; }
        .pf-cta::before { content: ""; position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 0%, rgba(76,224,167,0.16), transparent 60%); pointer-events: none; }
        .pf-cta-inner { position: relative; z-index: 1; max-width: 44rem; margin: 0 auto; }
        .pf-cta .pf-label { color: ${WF.green}; display: block; margin-bottom: 0.9rem; }
        .pf-cta h2 { font-family: 'Lora', serif; font-size: clamp(2rem, 4vw, 3rem); font-weight: 600; color: ${WF.cream}; line-height: 1.1; margin-bottom: 1rem; }
        .pf-cta h2 em { font-style: italic; color: ${WF.green}; }
        .pf-cta p { color: rgba(226,220,207,0.62); font-size: 1rem; line-height: 1.75; margin: 0 auto 2rem; max-width: 36rem; }
        .pf-cta-actions { display: flex; gap: 0.85rem; justify-content: center; flex-wrap: wrap; }
        .pf-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; padding: 14px 28px; border-radius: 8px; font-family: 'IBM Plex Mono', monospace; font-size: 13px; font-weight: 600; letter-spacing: 0.4px; cursor: pointer; text-decoration: none; border: 1px solid transparent; transition: transform .2s ease, box-shadow .2s ease, background .2s ease, border-color .2s ease; }
        .pf-btn:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 3px; }
        .pf-btn-light { background: ${WF.cream}; color: ${WF.black}; }
        .pf-btn-light:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(226,220,207,0.2); }
        .pf-btn-ghost { background: transparent; color: ${WF.cream}; border-color: rgba(226,220,207,0.35); }
        .pf-btn-ghost:hover { border-color: ${WF.cream}; background: rgba(226,220,207,0.08); }
        @media (max-width: 768px) { .pf-cta { padding: 4rem 0; } }

        /* ── Modal ── */
        .pf-modal-backdrop { position: fixed; inset: 0; z-index: 9999; background: rgba(7,3,3,0.88); backdrop-filter: blur(6px); overflow-y: auto; padding: 2.5rem 1.25rem; display: flex; align-items: flex-start; justify-content: center; }
        .pf-modal { width: 100%; max-width: 760px; margin: auto; background: ${WF.paper}; border-radius: 18px; overflow: hidden; box-shadow: 0 32px 90px rgba(0,0,0,0.5); }
        .pf-modal-hero { position: relative; height: 280px; overflow: hidden; }
        @media (max-width: 600px) { .pf-modal-hero { height: 200px; } }
        .pf-modal-hero img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .pf-modal-close { position: absolute; top: 16px; right: 16px; width: 38px; height: 38px; border-radius: 50%; background: rgba(7,3,3,0.62); color: ${WF.cream}; border: 1px solid rgba(226,220,207,0.25); font-size: 16px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background .2s ease; }
        .pf-modal-close:hover { background: ${WF.black}; }
        .pf-modal-close:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 2px; }
        .pf-modal-tag { position: absolute; left: 22px; bottom: 16px; background: ${WF.green}; color: ${WF.black}; font-family: 'Geist', sans-serif; font-size: 10px; font-weight: 700; padding: 5px 12px; border-radius: 999px; text-transform: uppercase; letter-spacing: 1.2px; }
        .pf-modal-body { padding: 2rem 2.5rem 2.25rem; }
        @media (max-width: 600px) { .pf-modal-body { padding: 1.5rem 1.35rem 1.75rem; } }
        .pf-modal-meta { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; font-size: 12.5px; color: rgba(7,3,3,0.58); margin-bottom: 1rem; }
        .pf-modal-meta strong { color: ${WF.black}; }
        .pf-modal h2 { font-family: 'Lora', serif; font-size: clamp(1.4rem, 3vw, 2rem); font-weight: 600; color: ${WF.black}; line-height: 1.22; margin: 0 0 1.25rem; }
        .pf-modal-text { font-size: 0.98rem; color: rgba(7,3,3,0.62); line-height: 1.85; }
        .pf-modal-text p { margin: 0 0 1rem; }
        .pf-modal-gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.75rem; margin-top: 1.5rem; }
        .pf-modal-gallery img { width: 100%; height: 170px; object-fit: cover; border-radius: 10px; display: block; }
        .pf-modal-tags { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-top: 1.5rem; }
        .pf-modal-foot { padding: 1.15rem 2.5rem 1.5rem; border-top: 1px solid rgba(7,3,3,0.09); display: flex; gap: 0.65rem; flex-wrap: wrap; }
        @media (max-width: 600px) { .pf-modal-foot { padding: 1rem 1.35rem 1.35rem; } }
        .pf-modal-btn { font-family: 'IBM Plex Mono', monospace; font-size: 13px; font-weight: 600; letter-spacing: 0.4px; padding: 12px 24px; border-radius: 8px; cursor: pointer; border: 1px solid transparent; transition: background .2s ease, transform .2s ease; }
        .pf-modal-btn:focus-visible { outline: 2px solid #0b6b4c; outline-offset: 2px; }
        .pf-modal-btn-dark { background: ${WF.black}; color: ${WF.cream}; }
        .pf-modal-btn-dark:hover { transform: translateY(-2px); }
        .pf-modal-btn-outline { background: transparent; color: ${WF.black}; border-color: rgba(7,3,3,0.25); }
        .pf-modal-btn-outline:hover { border-color: ${WF.black}; }

        @media (prefers-reduced-motion: reduce) {
          .pf-card, .pf-card-media img, .pf-card-foot span:last-child, .pf-stat, .pf-tab, .pf-btn { transition: none !important; }
          .pf-card:hover, .pf-stat:hover, .pf-tab:hover, .pf-btn:hover { transform: none; }
          .pf-card:hover .pf-card-media img { transform: none; }
        }
      `}</style>
      <ScrollReveal />
      <Navbar onBookClick={() => setBookOpen(true)} />
      <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

      {/* Hero */}
      <section className="pf-hero">
        <div
          className="pf-hero-bg"
          style={{ backgroundImage: `url(${clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777865846/WhatsApp_Image_2026-05-03_at_7.46.18_PM_iyx0a0.jpg', 1600)})` }}
        />
        <div className="pf-hero-shade" />
        <div className="pf-container pf-hero-inner">
          <span className="wf-label hero-anim-label" style={{ color: WF.green }}>Our Work</span>
          <h1>
            <span className="hero-line"><span className="hero-line-in">Proven <em>Excellence</em></span></span>
          </h1>
          <p className="hero-fade" style={{ '--d': '0.66s' } as React.CSSProperties}>A showcase of integrated results across marketing, real estate, and procurement.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="pf-stats">
        <div className="pf-container">
          <div className="pf-stats-grid">
            {[
              { num: '150', suf: '+', label: 'Projects Delivered', sub: 'Across all divisions' },
              { num: '80', suf: '+', label: 'Happy Clients', sub: 'Ghana & West Africa' },
              { num: '10', suf: '+', label: 'Years of Excellence', sub: 'Founded 2006' },
              { num: '3', suf: '', label: 'Core Divisions', sub: 'Marketing · RE · Procurement' },
            ].map((s, i) => (
              <div key={i} className="pf-stat">
                <div className="pf-stat-num">
                  {s.num}
                  <span>{s.suf}</span>
                </div>
                <div className="pf-stat-label">{s.label}</div>
                <div className="pf-stat-sub">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio grid */}
      <section className="pf-work" id="work">
        <div className="pf-container">
          <div className="pf-work-head">
            <span className="pf-label">Selected projects</span>
            <h2>
              Work that moved the <em>needle</em>
            </h2>
            <p>Filter by division and open any project to read the full story.</p>
          </div>

          {/* Filter tabs */}
          <div className="pf-tabs" role="tablist" aria-label="Filter projects by category">
            {CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={`pf-tab${active === cat ? ' active' : ''}`}
              >
                {cat}
                <span className="pf-tab-count">{catCount(cat)}</span>
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="pf-grid">
            {filtered.map((p) => (
              <article
                key={p.title}
                className="pf-card"
                role="button"
                tabIndex={0}
                aria-label={`View details: ${p.title}`}
                onClick={() => setModal(p)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setModal(p);
                  }
                }}
              >
                <div className="pf-card-media">
                  <Image
                    src={clImg(p.img, 800)}
                    alt={p.alt}
                    width={1200}
                    height={700}
                    sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="pf-badge">{p.badge}</span>
                  <div className="pf-result">
                    <strong>{p.result}</strong>
                    <span>{p.resultLabel}</span>
                  </div>
                </div>
                <div className="pf-card-body">
                  <div className="pf-card-cat">{p.category}</div>
                  <h3>{p.title}</h3>
                  <p className="pf-card-desc">{p.desc}</p>
                  <div className="pf-card-tags">
                    {p.tags.map((t) => (
                      <span key={t} className="pf-tag">{t}</span>
                    ))}
                  </div>
                  <div className="pf-card-foot">
                    <span>View Details</span>
                    <span aria-hidden="true">→</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pf-cta">
        <div className="pf-container pf-cta-inner">
          <span className="pf-label">Ready to Start?</span>
          <h2>
            Let&apos;s Build Your <em>Success Story</em>
          </h2>
          <p>Join 80+ businesses across Ghana who have trusted SMIC360 to deliver exceptional results.</p>
          <div className="pf-cta-actions">
            <button type="button" onClick={() => setBookOpen(true)} className="pf-btn pf-btn-light">
              Book Free Consultation
            </button>
            <a href="#work" className="pf-btn pf-btn-ghost">
              See All Work
            </a>
          </div>
        </div>
      </section>

      <Footer onBookClick={() => setBookOpen(true)} />
      <ChatPanel />

      {/* Project Detail Modal */}
      {mounted && modal && createPortal(
        <div
          className="pf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pf-modal-title"
          onClick={(e) => { if (e.target === e.currentTarget) setModal(null); }}
        >
          <div className="pf-modal">
            <div className="pf-modal-hero">
              <Image width={1200} height={560} src={clImg(modal.img, 1200)} alt={modal.title} />
              <button type="button" className="pf-modal-close" onClick={() => setModal(null)} aria-label="Close project details">
                ✕
              </button>
              <span className="pf-modal-tag">{modal.badge}</span>
            </div>
            <div className="pf-modal-body">
              <div className="pf-modal-meta">
                {modal.meta.map((m) => (
                  <span key={m.label}>
                    <strong>{m.label}:</strong> {m.val}
                  </span>
                ))}
              </div>
              <h2 id="pf-modal-title">{modal.title}</h2>
              <div className="pf-modal-text">
                {modal.fullDesc.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              {modal.galleryImages && modal.galleryImages.length > 0 && (
                <div className="pf-modal-gallery">
                  {modal.galleryImages.map((src, i) => (
                    <Image width={600} height={340} key={i} src={clImg(src, 600)} alt={`${modal.title} ${i + 1}`} />
                  ))}
                </div>
              )}
              <div className="pf-modal-tags">
                {modal.tags.map((t) => (
                  <span key={t} className="pf-tag">{t}</span>
                ))}
              </div>
            </div>
            <div className="pf-modal-foot">
              <button
                type="button"
                className="pf-modal-btn pf-modal-btn-dark"
                onClick={() => { setModal(null); setBookOpen(true); }}
              >
                Start a Similar Project
              </button>
              <button
                type="button"
                className="pf-modal-btn pf-modal-btn-outline"
                onClick={() => setModal(null)}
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
