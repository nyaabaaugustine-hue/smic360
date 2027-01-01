'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';
import { testimonials } from '@/content/testimonials';
import { clImg } from '@/components/ui/cloudinary';
import { submitForm } from '@/lib/forms';
import { trackLead } from '@/lib/analytics';

// Wayforth design tokens (scoped to this page)
const WF = {
  black: '#070303',
  dark: '#0e0b0a',
  cream: '#e2dccf',
  paper: '#fdfaf8',
  sand: '#eae5e1',
  white: '#ffffff',
  red: '#db3019',
  green: '#4ce0a7',
  brown: '#755347',
};

const teamMembers = [
  {
    id: 'christiana',
    img: clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777112403/CHRISTIANA_pmwgsx.jpg', 400),
    name: 'Christiana',
    role: 'Founder & CEO',
    bio: 'Over 20 years of industry experience excelling in Advertising, Marketing, and Business Management.',
    fullBio:
      "Christiana is the Founder and CEO of SMIC360 Limited. With over 20 years of industry experience, she has excelled in Advertising, Marketing, Business Management, and Hospitality. She also serves as Managing Director of Moonlight Shipping, Facility Manager of Christie's Homestay, Project Manager of The Phoenix Enclave, and Business Manager for Eagle EL Salt Ghana Limited and Osabusquare.",
  },
  {
    id: 'alberta',
    img: clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777112403/ALBERTA_jbrc1f.jpg', 400),
    name: 'Alberta',
    role: 'Finance Manager',
    bio: 'Strategic insight and financial acumen with an MBA in Finance from UGBS and 9+ years of experience.',
    fullBio:
      'Alberta holds a background in Sociology & Linguistics and an MBA in Finance from UGBS. She brings a unique blend of strategic insight and financial acumen to SMIC360. With over nine years of experience in administration and finance, she ensures the seamless execution of all projects and manages budgeting to guarantee the company\u2019s financial health.',
  },
  {
    id: 'samuel',
    img: clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777112169/NII-BOYE_mixzve.jpg', 400),
    name: 'Samuel',
    role: 'Creative & Production Manager',
    bio: 'Creative lead with 15+ years of experience crafting visually captivating and impactful marketing campaigns.',
    fullBio:
      'Samuel is a dynamic Creative & Production Manager with over 15 years of experience and a BFA in Publishing. He leads the creative team in delivering innovative and impactful marketing solutions, crafting visually captivating campaigns that drive client success.',
  },
];


function AnimCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (1800 / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return (
    <>
      {count}
      {suffix}
    </>
  );
}

function TeamModal({
  member,
  onClose,
}: {
  member: (typeof teamMembers)[0] | null;
  onClose: () => void;
}) {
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
            color: '#5a7186',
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

function ImageSlider() {
  const images = [
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777106950/Foxcooling-website-cover_p5grjz.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777106950/ec234641a21a9e03c50b708351c53603_vl5piv.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777110562/A-Guide-to-Media-Buying-Definition-Importance-Impact-and-Benefits-scaled-copy_uidwzc.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777111208/WhatsApp-Image-2025-08-18-at-14.16.35_e93040d9l_gwfnmu.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777114247/kkkl_nhdczf.avif',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777196963/1_j6fe4u.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777199309/VCC_dl6ehf.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777223498/medb_kngcnc.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777655037/360sm_mqzf0p.png',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777716251/coporatebranding_zj6toc.avif',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777716368/digiatmarket_nvyszh.avif',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777716529/mbuying_j3xzsw.avif',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777717817/PRINT_hvqppt.avif',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740050/IMG_9269_dwamrt.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740050/IMG_9282_wurlft.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740051/IMG_9274_ycespr.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740054/IMG_9272_mq8wja.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740059/IMG_9276_yv0mxx.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740085/IMG_9270_gd8psk.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740094/IMG_9280_idqvkd.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740095/IMG_9283_pzuadx.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740100/IMG_9286_c23rad.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740108/IMG_9277_xtj3z6.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740116/IMG_9287_wfqkka.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740121/IMG_9296_fudrfg.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740127/IMG_9290_sukybv.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740131/IMG_9292_wfk4t7.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740132/IMG_9291_rmaxrk.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740133/IMG_9289_ppuvp4.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740134/IMG_9278_xnlknf.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740134/IMG_9300_usbzke.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777740139/IMG_9304_orvwtw.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742699/1_1_csmex3.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742700/1_2_nciwfs.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742700/1_3_joxw7a.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742700/1_4_qkl1ss.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742700/1_6_wrnqmu.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742701/1_5_ckfuae.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742701/1_8_snv3sb.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742702/1_10_a6l5s3.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742702/1_7_bncntq.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777742702/1_9_dipy6a.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778064099/impex_iq2pho.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777865846/WhatsApp_Image_2026-05-03_at_7.41.12_PM_3_udwvxo.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777865846/WhatsApp_Image_2026-05-03_at_7.46.17_PM_1_hqdwyn.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777865846/WhatsApp_Image_2026-05-03_at_7.46.17_PM_2_sdh2bk.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777865846/WhatsApp_Image_2026-05-03_at_7.46.17_PM_kaqdd8.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777865846/WhatsApp_Image_2026-05-03_at_7.46.18_PM_iyx0a0.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777865847/WhatsApp_Image_2026-05-03_at_7.41.12_PM_1_fztiyx.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777865847/WhatsApp_Image_2026-05-03_at_7.41.12_PM_2_pvcfxj.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777865848/WhatsApp_Image_2026-05-03_at_7.34.08_PM_1_rkkyk2.jpg',
    'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777865848/WhatsApp_Image_2026-05-03_at_7.34.42_PM_wmgzu5.jpg',
  ];
  const [idx, setIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const lastIdxRef = useRef(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 4000);
    return () => clearInterval(t);
  }, [images.length]);
  useEffect(() => {
    if (lastIdxRef.current !== idx) {
      setPrevIdx(lastIdxRef.current);
      lastIdxRef.current = idx;
    }
  }, [idx]);
  return (
    <div style={{ position: 'relative', width: '100%', aspectRatio: '4/5', overflow: 'hidden', borderRadius: 4, background: WF.dark }}>
      {images.map((src, i) => {
        const nextIdx = (idx + 1) % images.length;
        if (i !== idx && i !== nextIdx && i !== prevIdx) return null;
        return (
          <Image
            key={src}
            src={clImg(src, 800)}
            alt="SMIC360 project"
            fill
            sizes="(max-width: 900px) 100vw, 40vw"
            priority={i === 0 && idx === 0}
            style={{
              objectFit: 'cover',
              opacity: i === idx ? 1 : 0,
              transform: i === idx ? 'scale(1)' : 'scale(1.06)',
              transition: 'opacity 0.9s ease, transform 1.2s ease',
            }}
          />
        );
      })}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(7,3,3,0.55) 0%, transparent 60%)', pointerEvents: 'none' }} />
      <button onClick={() => setIdx((i) => (i - 1 + images.length) % images.length)} aria-label="Previous" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 36, height: 36, borderRadius: '50%', background: 'rgba(7,3,3,0.5)', color: WF.cream, border: 'none', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>‹</button>
      <button onClick={() => setIdx((i) => (i + 1) % images.length)} aria-label="Next" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', width: 36, height: 36, borderRadius: '50%', background: 'rgba(7,3,3,0.5)', color: WF.cream, border: 'none', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>›</button>
      <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', background: 'rgba(7,3,3,0.5)', color: WF.cream, padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, fontFamily: "'IBM Plex Mono', sans-serif" }}>{idx + 1} / {images.length}</div>
    </div>
  );
}

export default function HomePage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [teamModal, setTeamModal] = useState<(typeof teamMembers)[0] | null>(null);
  const [consultEmail, setConsultEmail] = useState('');
  const [consultDone, setConsultDone] = useState(false);
  const [consultLoading, setConsultLoading] = useState(false);
  const [activeProcess, setActiveProcess] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const openBook = () => setBookOpen(true);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    setConsultLoading(true);
    try {
      const result = await submitForm('consultation', new FormData(e.currentTarget as HTMLFormElement));
      if (result.ok) {
        setConsultDone(true);
        setConsultEmail('');
        trackLead('home_consultation');
      }
    } catch {
      /* silent */
    }
    setConsultLoading(false);
  };

  const processSteps = [
    {
      title: 'Consultancy',
      subtitle: 'Stage 1 — When Applicable',
      desc: 'Agency meets with client to assess needs and agree on budget and implementation schedule. Initial research is carried out, after which ideas, findings and recommendations are presented with an implementation plan. Agency implements and monitors all activities, then presents a performance report for evaluation.',
    },
    {
      title: 'Concept & Layout',
      subtitle: 'Stage 2 — Creative & Media',
      desc: 'Following stage one, a media campaign is mounted. Agency comes up with concepts and layouts, PR interventions or media placement tailored specifically to client goals and budget.',
    },
    {
      title: 'Service Package',
      subtitle: 'Pay Per Project or Retainer',
      desc: 'Clients choose between Pay Per Project (each project individually — concepts, PR services, advisory) or one of our Retainer packages — Creative, Marketing, Media/PR, or General — paid as a flat fee for an agreed period with no extra charges.',
    },
    {
      title: 'Delivery & Report',
      subtitle: 'Evaluation & Ongoing Support',
      desc: 'Agency implements and monitors all activities, then presents a full performance report to client. We work together as family — management staff, clients, and suppliers all working together to ensure maximum satisfaction and value.',
    },
  ];

  const services = [
    {
      title: 'Advertising & Marketing',
      desc: 'Laying the foundation for brand power and market dominance. A comprehensive ecosystem of creative and strategic services that build powerful, memorable brands.',
      href: '/solutions',
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778064099/impex_iq2pho.jpg',
    },
    {
      title: 'Real Estate Development',
      desc: 'Transforming potential into premium assets. Full lifecycle property development and asset management, ensuring architectural excellence.',
      href: '/the-phoenix-enclave',
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777872542/thisone-logo_x1cl2c.png',
    },
    {
      title: 'Procurement & Supply',
      desc: 'Streamlining global sourcing with precision and reliability. We act as your dedicated sourcing partner for high-quality materials.',
      href: '/solutions',
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777655037/360sm_mqzf0p.png',
    },
  ];

  const sectors = [
    'Marketing',
    'Real Estate',
    'Procurement',
    'Hospitality',
    'Construction',
    'Consumer Goods',
    'Power Solutions',
    'Financial Services',
    'Technology',
    'Public Sector',
  ];

  const faqs = [
    {
      q: 'What is SMIC360 Limited?',
      a: 'SMIC360 Limited is a full service advertising and integrated marketing company which offers comprehensive marketing communication support. Founded in 2006 and incorporated as a Limited Liability Company in 2011, we operate across three core divisions: Advertising & Marketing, Real Estate Development, and Procurement & Supply Services.',
    },
    {
      q: 'Where is SMIC360 based?',
      a: 'Our head office is at 1st Floor, Verostina House, Opposite DSTV Office, Community 18, Off Spintex Road, Accra, Ghana. We serve clients across Greater Accra and beyond.',
    },
    {
      q: 'What is The Phoenix Enclave?',
      a: "The Phoenix Enclave is SMIC360's flagship real estate development — a modern, gated mini-community offering premium residential units in a serene, secured locality in Greater Accra. Phase 1 delivered 24 homes and further phases are underway.",
    },
    {
      q: 'What types of procurement does SMIC360 handle?',
      a: 'We handle a broad range of procurement needs including industrial equipment, technical consumables, office furniture & IT infrastructure, construction materials, and specialised corporate supplies. We manage the entire sourcing-to-delivery chain.',
    },
    {
      q: 'How do I start working with SMIC360?',
      a: 'The easiest way is to book a free consultation. Fill in the booking form on our website, call 024 478 3099, or email info@smic360.com. A member of our team will reach out within 2 business hours to schedule a discovery call.',
    },
    {
      q: 'Do you offer free consultations?',
      a: 'Yes — we offer a complimentary initial consultation where we learn about your business challenges and outline how SMIC360 can help. There is no obligation and no cost.',
    },
  ];

  const caseStudies = [
    {
      title: 'Sigma Air Conditioners',
      sub: 'Brand Launch & Market Expansion',
      href: '/portfolio',
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778064099/impex_iq2pho.jpg',
      large: true,
    },
    {
      title: 'The Phoenix Enclave — Phase 1',
      sub: '24 Homes · Greater Accra',
      href: '/portfolio',
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777872542/thisone-logo_x1cl2c.png',
      large: false,
    },
    {
      title: 'Haiflow S.A.L',
      sub: 'Luxury Sanitary Ware Launch',
      href: '/portfolio',
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778066996/ukku_ysry0p.jpg',
      large: false,
    },
    {
      title: 'Cummins Ghana',
      sub: 'Market Entry & Brand Establishment',
      href: '/portfolio',
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778067563/download_1_du3rfn.jpg',
      large: true,
    },
    {
      title: 'Office Furniture & IT Supply',
      sub: 'Office Fit-out · Saved 12%',
      href: '/portfolio',
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777655037/360sm_mqzf0p.png',
      large: false,
    },
    {
      title: 'Fox Cooling',
      sub: 'From HVAC to Full MEP Solutions',
      href: '/portfolio',
      img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1778064863/ju6_p08ldl.jpg',
      large: false,
    },
  ];

  return (
    <>
      <style>{`
        .wf-label { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.6px; text-transform:uppercase; }
        .wf-btn { font-family:'IBM Plex Mono',sans-serif; font-size:13px; font-weight:600; letter-spacing:0.4px; }
        .wf-section { padding: 6rem 0; }
        @media (max-width:768px){ .wf-container{padding:0 1.25rem;} .wf-section{padding:4rem 0;} }
        .wf-hero { background:${WF.black}; color:${WF.cream}; padding:8.5rem 0 5rem; position:relative; overflow:hidden; }
        @media (max-width:768px){ .wf-hero { padding-top:7rem; } }
        .wf-hero-grid { display:grid; grid-template-columns:1.1fr 0.9fr; gap:4rem; align-items:center; }
        @media (max-width:900px){ .wf-hero-grid{grid-template-columns:1fr;} }
        .wf-hero h1 { font-size:clamp(2.5rem,5.5vw,4.5rem); line-height:1.05; color:${WF.cream}; }
        .wf-hero p { color:rgba(226,220,207,0.72); font-size:1.125rem; line-height:1.7; max-width:34rem; margin:1.5rem 0 2.5rem; }
        /* Hero text entrance */
        .hero-anim-label { animation: heroLabelIn 0.8s cubic-bezier(0.22,1,0.36,1) 0.35s both; }
        .hero-line { display:block; overflow:hidden; padding-bottom:0.12em; margin-bottom:-0.12em; }
        .hero-line-in { display:inline-block; animation: heroLineUp 1s cubic-bezier(0.22,1,0.36,1) both; }
        .hero-line:nth-child(1) .hero-line-in { animation-delay:0.45s; }
        .hero-line:nth-child(2) .hero-line-in { animation-delay:0.57s; }
        .hero-line:nth-child(3) .hero-line-in { animation-delay:0.69s; }
        .hero-fade { animation: heroFadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both; animation-delay: var(--d, 0.8s); }
        @keyframes heroLabelIn { from { opacity:0; letter-spacing:3.4px; transform:translateY(6px); } to { opacity:1; letter-spacing:1.6px; transform:none; } }
        @keyframes heroLineUp { from { opacity:0; transform:translateY(115%); } to { opacity:1; transform:translateY(0); } }
        @keyframes heroFadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }
        @media (prefers-reduced-motion: reduce) { .hero-anim-label, .hero-line-in, .hero-fade { animation:none !important; opacity:1 !important; transform:none !important; } }
        .wf-btn-primary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:${WF.cream}; color:${WF.black}; text-decoration:none; border:none; cursor:pointer; transition:transform .2s, box-shadow .2s; }
        .wf-btn-primary:hover { transform:translateY(-2px); box-shadow:0 10px 30px rgba(226,220,207,0.25); }
        .wf-btn-secondary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:transparent; color:${WF.cream}; text-decoration:none; border:1px solid rgba(226,220,207,0.3); cursor:pointer; transition:background .2s, border-color .2s; }
        .wf-btn-secondary:hover { background:rgba(226,220,207,0.08); border-color:${WF.cream}; }
        .wf-img { width:100%; height:100%; object-fit:cover; border-radius:4px; }
        .wf-stats { background:${WF.dark}; color:${WF.cream}; padding:5rem 0; }
        .wf-stats-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:1.5rem; }
        @media (max-width:768px){ .wf-stats-grid{grid-template-columns:repeat(2,1fr);} }
        .wf-stat { text-align:center; padding:1.5rem 1rem; border:1px solid rgba(226,220,207,0.12); border-radius:4px; background:rgba(226,220,207,0.04); }
        .wf-stat-num { font-family:'Lora',serif; font-size:clamp(2.25rem,4vw,3.25rem); font-weight:600; color:${WF.cream}; line-height:1; }
        .wf-stat-num span { color:${WF.green}; }
        .wf-stat-label { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.4px; text-transform:uppercase; color:rgba(226,220,207,0.55); margin-top:0.6rem; }
        .wf-stat-desc { font-size:0.8rem; color:rgba(226,220,207,0.35); margin-top:0.3rem; }
        .wf-problem { background:${WF.paper}; }
        .wf-cards { display:grid; grid-template-columns:repeat(3,1fr); gap:1.5rem; margin-top:3rem; }
        @media (max-width:900px){ .wf-cards{grid-template-columns:1fr;} }
        .wf-card { background:${WF.white}; border:1px solid rgba(7,3,3,0.08); border-radius:4px; padding:2rem; transition:transform .25s, box-shadow .25s; }
        .wf-card:hover { transform:translateY(-4px); box-shadow:0 12px 32px rgba(7,3,3,0.08); }
        .wf-card h3 { font-size:1.35rem; margin-bottom:.75rem; }
        .wf-card p { color:#5a5a5a; line-height:1.7; font-size:0.95rem; }
        .wf-services { background:${WF.sand}; }
        .wf-service { display:grid; grid-template-columns:1fr 1fr; gap:2rem; align-items:center; padding:2.5rem 0; border-bottom:1px solid rgba(7,3,3,0.08); }
        .wf-service:last-child { border-bottom:none; }
        @media (max-width:900px){ .wf-service{grid-template-columns:1fr;} }
        .wf-service img { border-radius:4px; aspect-ratio:4/3; object-fit:cover; width:100%; }
        .wf-service h3 { font-size:1.75rem; margin-bottom:.75rem; }
        .wf-service p { color:#5a5a5a; line-height:1.7; margin-bottom:1.25rem; }
        .wf-service a { color:${WF.black}; font-family:'IBM Plex Mono',sans-serif; font-size:13px; font-weight:600; text-decoration:none; border-bottom:1px solid ${WF.black}; padding-bottom:2px; }
        .wf-sectors { background:${WF.black}; color:${WF.cream}; padding:4rem 0; overflow:hidden; }
        .wf-marquee { display:flex; gap:3rem; white-space:nowrap; animation:wfScroll 30s linear infinite; }
        @keyframes wfScroll { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        .wf-sector { font-family:'Lora',serif; font-size:clamp(1.5rem,3vw,2.25rem); font-weight:500; color:rgba(226,220,207,0.7); }
        .wf-cases { background:${WF.paper}; }
        .wf-case { display:grid; grid-template-columns:0.6fr 1.4fr; gap:2rem; padding:2.5rem 0; border-bottom:1px solid rgba(7,3,3,0.08); align-items:center; }
        .wf-case:last-child { border-bottom:none; }
        @media (max-width:900px){ .wf-case{grid-template-columns:1fr;} }
        .wf-case-avatar { width:80px; height:80px; border-radius:4px; object-fit:cover; }
        .wf-case-quote { font-family:'Lora',serif; font-size:1.25rem; line-height:1.5; color:${WF.black}; margin-bottom:1rem; }
        .wf-case-meta { font-family:'Geist',sans-serif; font-size:12px; color:#7a7a7a; }
        .wf-case-metric { font-family:'Lora',serif; font-size:2.5rem; font-weight:600; color:${WF.green}; }
        .wf-process { background:${WF.dark}; color:${WF.cream}; }
        .wf-step { display:grid; grid-template-columns:80px 1fr; gap:1.5rem; padding:2rem 0; border-bottom:1px solid rgba(226,220,207,0.1); cursor:pointer; }
        .wf-step:last-child { border-bottom:none; }
        .wf-step-num { font-family:'IBM Plex Mono',sans-serif; font-size:12px; color:${WF.green}; letter-spacing:1px; padding-top:.5rem; }
        .wf-step h3 { font-size:1.5rem; color:${WF.cream}; margin-bottom:.5rem; }
        .wf-step p { color:rgba(226,220,207,0.65); line-height:1.7; }
        .wf-about { background:${WF.paper}; }
        .wf-about-grid { display:grid; grid-template-columns:1fr 1fr; gap:4rem; align-items:center; }
        @media (max-width:900px){ .wf-about-grid{grid-template-columns:1fr;} }
        .wf-faq { background:${WF.sand}; }
        .wf-faq-item { border-bottom:1px solid rgba(7,3,3,0.1); padding:1.25rem 0; cursor:pointer; }
        .wf-faq-q { display:flex; justify-content:space-between; align-items:center; font-family:'Lora',serif; font-size:1.1rem; font-weight:600; }
        .wf-faq-a { color:#5a5a5a; line-height:1.7; margin-top:.75rem; font-size:0.95rem; }
        .wf-cta { background:${WF.black}; color:${WF.cream}; padding:6rem 0; text-align:center; }
        .wf-cta h2 { font-size:clamp(2rem,4vw,3.25rem); color:${WF.cream}; margin-bottom:1rem; }
        .wf-cta p { color:rgba(226,220,207,0.65); max-width:36rem; margin:0 auto 2rem; line-height:1.7; }

        /* Case study grid with premium animations */
        .cs-section { width:100%; padding:30px 0; background:${WF.white}; font-family:Arial, sans-serif; }
        .cs-container { max-width:1200px; margin:auto; padding:0 30px; }
        .cs-title { font-size:20px; font-weight:600; color:#171717; margin:0 0 16px; }
        .cs-grid { display:grid; grid-template-columns:repeat(4, 1fr); grid-template-rows:repeat(2, 150px); gap:12px; }
        .cs-card { position:relative; display:block; overflow:hidden; border-radius:16px; background:#eee; isolation:isolate; box-shadow:0 2px 10px rgba(0,0,0,0.06); transition:transform 0.6s cubic-bezier(0.22,1,0.36,1), box-shadow 0.6s cubic-bezier(0.22,1,0.36,1); animation:csCardRise 0.9s cubic-bezier(0.22,1,0.36,1) backwards; }
        .cs-card:nth-child(1) { animation-delay:0.05s; }
        .cs-card:nth-child(2) { animation-delay:0.15s; }
        .cs-card:nth-child(3) { animation-delay:0.25s; }
        .cs-card:nth-child(4) { animation-delay:0.35s; }
        .cs-card:nth-child(5) { animation-delay:0.45s; }
        .cs-card:nth-child(6) { animation-delay:0.55s; }
        @keyframes csCardRise { from { opacity:0; transform:translateY(24px) scale(0.97); } to { opacity:1; transform:translateY(0) scale(1); } }
        .cs-card.large { grid-row:span 2; }
        .cs-card:hover { transform:translateY(-6px); box-shadow:0 18px 40px rgba(0,0,0,0.18); }
        .cs-card:focus-visible { outline:2px solid #171717; outline-offset:3px; }
        .cs-card img { width:100%; height:100%; object-fit:cover; display:block; transition:transform 1.2s cubic-bezier(0.22,1,0.36,1), filter 0.8s ease; }
        .cs-card:hover img { transform:scale(1.1); filter:saturate(1.1); }
        .cs-card::after { content:""; position:absolute; inset:0; background:linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0.05) 55%, transparent); opacity:0.85; transition:opacity 0.6s ease; pointer-events:none; z-index:1; }
        .cs-card:hover::after { opacity:1; }
        .cs-card::before { content:""; position:absolute; top:0; left:-150%; width:60%; height:100%; z-index:1; background:linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.35) 50%, transparent 100%); transform:skewX(-18deg); transition:left 0.9s cubic-bezier(0.22,1,0.36,1); pointer-events:none; }
        .cs-card:hover::before { left:160%; }
        .cs-card span { position:absolute; z-index:2; bottom:12px; left:12px; max-width:calc(100% - 24px); padding:6px 14px; border-radius:30px; background:rgba(255,255,255,0.9); backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); color:#111; font-size:12px; font-weight:500; line-height:1.4; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; transition:transform 0.5s cubic-bezier(0.22,1,0.36,1), background 0.4s ease, box-shadow 0.4s ease; }
        .cs-card:hover span { transform:translateY(-4px); background:rgba(255,255,255,1); box-shadow:0 8px 20px rgba(0,0,0,0.18); }
        @media (max-width:768px){ .cs-container{padding:0 18px;} .cs-grid{grid-template-columns:repeat(2, 1fr); grid-template-rows:none; grid-auto-rows:145px; gap:10px;} }
        @media (max-width:420px){ .cs-grid{grid-auto-rows:120px; gap:8px;} .cs-card{border-radius:12px;} .cs-card span{bottom:8px; left:8px; max-width:calc(100% - 16px); font-size:11px; padding:5px 10px;} }
        @media (prefers-reduced-motion: reduce){ .cs-card, .cs-card img, .cs-card::before, .cs-card span { animation:none !important; transition:none !important; } .cs-card { opacity:1; transform:none; } .wf-marquee { animation:none !important; } }
      `}</style>

      <div className="wf-page">
        <ScrollReveal />
        <Navbar onBookClick={openBook} />
        <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />
        <TeamModal member={teamModal} onClose={() => setTeamModal(null)} />

        {/* Hero */}
        <section className="wf-hero">
          <div className="wf-container">
            <div className="wf-hero-grid">
              <div>
                <span className="wf-label hero-anim-label" style={{ color: WF.green, display: 'block', marginBottom: '1.5rem' }}>
                  SMIC360 Limited — Accra, Ghana
                </span>
                <h1>
                  <span className="hero-line"><span className="hero-line-in">Building Foundations.</span></span>
                  <span className="hero-line"><span className="hero-line-in">Branding Futures.</span></span>
                  <span className="hero-line"><span className="hero-line-in"><em style={{ fontStyle: 'italic', color: WF.cream }}>Connecting Markets.</em></span></span>
                </h1>
                <p className="hero-fade" style={{ '--d': '0.8s' } as React.CSSProperties}>
                  At SMIC360, we drive growth by aligning strategy with execution across three critical business pillars —
                  Advertising &amp; Marketing, Real Estate Development, and Procurement &amp; Supply — eliminating
                  fragmentation with seamless, results-driven experiences across the entire value chain.
                </p>
                <div className="hero-fade" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', '--d': '0.92s' } as React.CSSProperties}>
                  <button onClick={openBook} className="wf-btn wf-btn-primary">
                    Book a free call
                  </button>
                  <Link href="/portfolio" className="wf-btn wf-btn-secondary">
                    See case studies
                  </Link>
                </div>
              </div>
              <div style={{ aspectRatio: '4/5', overflow: 'hidden', borderRadius: 4 }}>
                <ImageSlider />
              </div>
            </div>
          </div>
        </section>

        {/* Trusted by */}
        <section style={{ background: WF.paper, padding: '3rem 0', borderBottom: '1px solid rgba(7,3,3,0.08)' }}>
          <div className="wf-container">
            <p style={{ textAlign: 'center', fontSize: 11, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(7,3,3,0.45)', marginBottom: '1.5rem' }}>Trusted by leading organisations</p>
            <style>{`
              .partner-track { display: flex; align-items: center; gap: 4rem; width: max-content; animation: partnerScroll 40s linear infinite; }
              .partner-track:hover { animation-play-state: paused; }
              @media (prefers-reduced-motion: reduce) { .partner-track { animation: none !important; } }
              @keyframes partnerScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
              .partner-item { height: 36px; display: flex; align-items: center; flex-shrink: 0; }
              .partner-item img { height: 36px; width: auto; max-width: 120px; object-fit: contain; filter: grayscale(100%) opacity(0.7); transition: filter 0.2s; }
              .partner-item img:hover { filter: grayscale(0%) opacity(1); }
              .partner-item img.mtn-logo { filter: none !important; opacity: 0.95 !important; }
              .partner-item img.mtn-logo:hover { filter: none !important; opacity: 1 !important; }
              .partner-item span { font-family: 'Lora', serif; font-size: 15px; font-weight: 600; color: rgba(7,3,3,0.55); white-space: nowrap; }
            `}</style>
            <div style={{ overflow: 'hidden', width: '100%', position: 'relative' }}>
              <div className="partner-track">
                {Array.from({ length: 2 }).map((_, dup) => (
                  <div key={dup} style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexShrink: 0 }}>
                    {[
                      { name: 'GCB Bank', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/GCB_Bank.jpg/330px-GCB_Bank.jpg' },
                      { name: 'MTN Ghana', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/MTN_Logo.png/330px-MTN_Logo.png' },
                      { name: 'Cocobod', src: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6d/Ghana_Cocoa_Board_%28Cocobod%29_logo.jpg/330px-Ghana_Cocoa_Board_%28Cocobod%29_logo.jpg' },
                      { name: 'GNPC', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Ghana_National_Petroleum_Corporation_%28GNPC%29_logo.JPG/330px-Ghana_National_Petroleum_Corporation_%28GNPC%29_logo.JPG' },
                      { name: 'Stanbic Bank', src: 'https://images-v2.aventure.vc/logos/1h3/1h3hFEiaT8c9e7aef3ou8.png' },
                      { name: 'ECG', src: 'https://www.ecg.com.gh/images/ECG_Logo_Official.jpg' },
                      { name: 'Ashfoam', src: 'https://ashfoam.com/wp-content/uploads/2021/10/cropped-3Artboard-1@0.75x-8.png' },
                      { name: 'CAF', src: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Caf_llogo.svg' },
                      { name: 'Adwinsa Publications', src: 'https://adwinsa.net/wp-content/uploads/2022/02/logo.jpg' },
                      { name: 'Claturally Natural Hair', src: 'https://wearclatural.com/cdn/shop/files/Clatural__Logo._Ghana.png?width=160' },
                      { name: 'Montessori Training Center', src: null },
                    ].map((p) => (
                      <div key={p.name + dup} className="partner-item" title={p.name}>
                        {p.src ? (
                          <Image src={p.src} alt={p.name} width={120} height={36} className={p.name === 'MTN Ghana' ? 'mtn-logo' : undefined} style={p.name === 'MTN Ghana' ? { width: 'auto', height: 36, filter: 'none', opacity: 0.9 } : { width: 'auto', height: 36 }} />
                        ) : (
                          <span>{p.name}</span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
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
                    <AnimCounter target={s.num} suffix="" />
                    <span>{s.suffix}</span>
                  </div>
                  <div className="wf-stat-label">{s.label}</div>
                  <div className="wf-stat-desc">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="wf-section wf-problem">
          <div className="wf-container">
            <span className="wf-label" style={{ color: WF.green }}>Who we are</span>
            <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem', maxWidth: '40rem' }}>
              Our core solutions — a fully integrated 360° approach
            </h2>
            <div className="wf-cards">
              {[
                {
                  title: 'Our Vision',
                  desc: 'To be a globally recognized multi-sector powerhouse, delivering the excellence that empowers sustainable growth.',
                },
                {
                  title: 'Our Mission',
                  desc: 'To engineer growth and deliver measurable results through strategic excellence, data-informed decision-making, and operational precision — all under one roof.',
                },
                {
                  title: 'Our Approach',
                  desc: 'We eliminate fragmentation by providing seamless, results-driven experiences across the entire value chain — marketing, real estate and procurement.',
                },
              ].map((c, i) => (
                <div key={i} className="wf-card">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="wf-section wf-services">
          <div className="wf-container">
            <span className="wf-label" style={{ color: WF.green }}>Our services</span>
            <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem', marginBottom: '1rem' }}>
              What our clients hire us to change
            </h2>
            <Link href="/solutions" className="wf-btn" style={{ color: WF.black, textDecoration: 'none', borderBottom: `1px solid ${WF.black}`, paddingBottom: 2 }}>
              Explore solutions →
            </Link>
            {services.map((s, i) => (
              <div key={i} className="wf-service">
                <div>
                  <Image src={clImg(s.img, 800)} alt={s.title} width={1200} height={900} />
                </div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <Link href={s.href}>Learn more →</Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sectors */}
        <section className="wf-sectors">
          <div className="wf-container" style={{ marginBottom: '2rem' }}>
            <span className="wf-label" style={{ color: WF.green }}>Sector focus</span>
            <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem', color: WF.cream }}>
              Industries we know well
            </h2>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div className="wf-marquee">
              {[...sectors, ...sectors].map((s, i) => (
                <span key={i} className="wf-sector">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Case studies */}
        <section className="wf-section wf-cases">
          <div className="wf-container">
            <span className="wf-label" style={{ color: WF.green }}>Client stories</span>
            <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem', marginBottom: '1rem' }}>
              Trusted by leaders who can&apos;t afford to guess
            </h2>
            <Link href="/portfolio" className="wf-btn" style={{ color: WF.black, textDecoration: 'none', borderBottom: `1px solid ${WF.black}`, paddingBottom: 2 }}>
              All case studies →
            </Link>
            {testimonials.map((t, i) => (
              <div key={i} className="wf-case">
                <div>
                  <div className="wf-case-metric">{t.metric}</div>
                  <Image src={clImg(t.avatar, 160)} alt={t.name} width={80} height={80} className="wf-case-avatar" style={{ marginTop: '1rem' }} />
                </div>
                <div>
                  <p className="wf-case-quote">{t.text}</p>
                  <div className="wf-case-meta">
                    {t.name} — {t.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Case study grid */}
        <section className="cs-section" aria-labelledby="case-studies-title">
          <div className="cs-container">
            <h2 id="case-studies-title" className="cs-title">Explore Our Work</h2>
            <div className="cs-grid">
              {caseStudies.map((c) => (
                <Link
                  key={c.title}
                  href={c.href}
                  className={`cs-card${c.large ? ' large' : ''}`}
                  aria-label={`${c.title} — ${c.sub}`}
                >
                  <Image src={clImg(c.img, 900)} alt={c.title} width={900} height={600} sizes="(max-width: 768px) 50vw, 25vw" />
                  <span>{c.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="wf-section wf-process">
          <div className="wf-container">
            <span className="wf-label" style={{ color: WF.green }}>How we work</span>
            <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem', marginBottom: '2rem', color: WF.cream }}>
              A simple, proven process
            </h2>
            {processSteps.map((s, i) => (
              <div
                key={i}
                className="wf-step"
                role="button"
                tabIndex={0}
                aria-pressed={activeProcess === i}
                onClick={() => setActiveProcess(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProcess(i);
                  }
                }}
                style={{ opacity: activeProcess === i ? 1 : 0.6 }}
              >
                <div className="wf-step-num">{s.subtitle}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section className="wf-section wf-about">
          <div className="wf-container">
            <div className="wf-about-grid">
              <div>
                <span className="wf-label" style={{ color: WF.green }}>About us</span>
                <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem', marginBottom: '1rem' }}>
                  SMIC360 was built by leaders who turn strategy into real results
                </h2>
                <p style={{ color: '#5a5a5a', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  Our Vision: to be a globally recognized multi-sector powerhouse, delivering the excellence that
                  empowers sustainable growth. Our Mission: to engineer growth and deliver measurable results through
                  strategic excellence, data-informed decision-making, and operational precision — all under one roof.
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <Link href="/about" className="wf-btn wf-btn-primary" style={{ background: WF.black, color: WF.cream }}>
                    Our story
                  </Link>
                  <button
                    onClick={() => setTeamModal(teamMembers[0])}
                    className="wf-btn wf-btn-secondary"
                    style={{ color: WF.black, borderColor: 'rgba(7,3,3,0.3)' }}
                  >
                    Meet the team
                  </button>
                </div>
              </div>
              <div style={{ aspectRatio: '4/3', overflow: 'hidden', borderRadius: 4 }}>
                <Image
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80"
                  alt="SMIC360 team"
                  width={800}
                  height={600}
                  className="wf-img"
                  style={{ height: '100%' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="wf-section wf-faq">
          <div className="wf-container" style={{ maxWidth: '56rem' }}>
            <span className="wf-label" style={{ color: WF.green }}>FAQ</span>
            <h2 style={{ fontSize: 'clamp(1.875rem,3.5vw,2.625rem)', marginTop: '0.75rem', marginBottom: '2rem' }}>
              The questions we are asked first
            </h2>
            {faqs.map((f, i) => (
              <div key={i} className="wf-faq-item">
                <button
                  type="button"
                  className="wf-faq-q"
                  aria-expanded={openFaq === i}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', color: 'inherit' }}
                >
                  <span>{f.q}</span>
                  <span style={{ color: WF.green }} aria-hidden="true">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <div className="wf-faq-a" id={`faq-a-${i}`}>{f.a}</div>}
              </div>
            ))}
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
