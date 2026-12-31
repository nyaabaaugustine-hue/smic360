'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';

const PAGE_TITLE = 'FAQ | SMIC360 Limited';
const PAGE_DESC =
  'Answers to your questions about SMIC360 — our marketing, real estate, and procurement services, how to work with us, and more.';

const WF = {
  black: '#070303',
  dark: '#0e0b0a',
  cream: '#e2dccf',
  paper: '#fdfaf8',
  sand: '#eae5e1',
  white: '#ffffff',
  green: '#4ce0a7',
};

const faqs = [
  {
    category: 'General',
    items: [
      { q: 'What is SMIC360 Limited?', a: 'SMIC360 Limited is a full service advertising and integrated marketing company which offers comprehensive marketing communication support. Founded in 2006 and incorporated as a Limited Liability Company in 2011, we operate across three core divisions: Advertising & Marketing, Real Estate Development, and Procurement & Supply Services.' },
      { q: 'Where is SMIC360 based?', a: 'Our head office is at 1st Floor, Verostina House, Opposite DSTV Office, Community 18, Off Spintex Road, Accra, Ghana. We serve clients across Greater Accra and beyond.' },
      { q: 'How long has SMIC360 been operating?', a: 'SMIC360 was registered in 2006 and started formal operations in April 2009. It was started as a Sole Proprietorship and later in 2011 converted to a Limited Liability Company — to ensure proper documentation and to grow the company beyond the founder. We have delivered 150+ projects across our three service divisions.' },
    ],
  },
  {
    category: 'Marketing & Branding',
    items: [
      { q: 'What marketing services does SMIC360 offer?', a: 'We provide a full suite of advertising and marketing services including: Marketing & PR (branding, strategic planning, budgeting, sales growth strategies and general marketing advisory), Advertising (Print, Outdoor/Billboards, Broadcast — TV, Radio, Internet), Corporate Branding, Multimedia Graphics (3D Designs, Photography, Animation, Video Editing, Website Design), Media Buying & Planning, Print Management, Social Media Packages, and Corporate Apparel & PPE.' },
      { q: 'How long does a typical branding project take?', a: 'Timelines vary based on scope and budget. Our process begins with a consultancy meeting to assess your needs, agree on a budget and implementation schedule. Research is carried out, ideas and recommendations are presented, then we implement. A performance report is presented to client upon completion. Contact us for a specific project timeline.' },
      { q: 'Do you work with both startups and established companies?', a: 'Absolutely. We work with startups building from scratch as well as established corporates undertaking rebrands. Our process adapts to your stage, budget, and growth objectives.' },
    ],
  },
  {
    category: 'Real Estate',
    items: [
      { q: 'What is The Phoenix Enclave?', a: "The Phoenix Enclave is SMIC360's flagship real estate development — a modern, gated mini-community offering premium residential units in a serene, secured locality in Greater Accra. Phase 1 delivered 24 homes and further phases are underway." },
      { q: 'Can I purchase a unit as an investment?', a: 'Yes. The Phoenix Enclave is designed for both homebuyers and investors. Units in our development corridor have demonstrated strong capital appreciation and rental yield. Contact us for a full investment brief.' },
      { q: 'How do I schedule a site visit?', a: 'Simply book a consultation using the "Book Us" button on our website, call us at 024 478 3099, or email info@smic360.com. Our real estate team will arrange a guided site visit at your convenience.' },
    ],
  },
  {
    category: 'Procurement',
    items: [
      { q: 'What types of procurement does SMIC360 handle?', a: 'We handle a broad range of procurement needs including industrial equipment, technical consumables, office furniture & IT infrastructure, construction materials, and specialised corporate supplies. We manage the entire sourcing-to-delivery chain.' },
      { q: 'How does SMIC360 ensure value for money?', a: 'Our vendor network spans over 150 pre-vetted suppliers locally and internationally. We use competitive tendering, price benchmarking, and contract negotiation to consistently deliver 15–22% cost savings over standard market rates.' },
      { q: 'Can you handle urgent or large-scale procurement requests?', a: 'Yes. We have managed large-scale state enterprise supply contracts worth millions of cedis and can mobilise quickly for urgent requirements. We recommend reaching out as early as possible so we can allocate the right team resources.' },
    ],
  },
  {
    category: 'Working With Us',
    items: [
      { q: 'How do I start working with SMIC360?', a: 'The easiest way is to book a free consultation. Fill in the booking form on our website, call 024 478 3099, or email info@smic360.com. A member of our team will reach out within 2 business hours to schedule a discovery call.' },
      { q: 'Do you offer free consultations?', a: 'Yes — we offer a complimentary initial consultation where we learn about your business challenges and outline how SMIC360 can help. There is no obligation and no cost.' },
      { q: 'What are your payment terms?', a: 'Payment terms vary by project type and scope. We typically work on a milestone payment structure for larger engagements. Details will be clearly outlined in your proposal and service agreement.' },
    ],
  },
];

export default function FAQPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [activeCat, setActiveCat] = useState('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = PAGE_TITLE;
    document.querySelector('meta[name="description"]')?.setAttribute('content', PAGE_DESC);
  }, []);

  const term = query.trim().toLowerCase();
  const filtered = faqs
    .filter((g) => activeCat === 'All' || g.category === activeCat)
    .map((g) => ({
      ...g,
      items: g.items.filter(
        (it) => !term || `${it.q} ${it.a}`.toLowerCase().includes(term)
      ),
    }))
    .filter((g) => g.items.length > 0);
  const total = filtered.reduce((n, g) => n + g.items.length, 0);
  const totalQuestions = faqs.reduce((n, g) => n + g.items.length, 0);

  const toggle = (key: string) => setOpenKey(openKey === key ? null : key);

  const pickCategory = (cat: string) => {
    setActiveCat(cat);
    setOpenKey(null);
  };

  let flatIndex = -1;

  return (
    <>
      <style>{`
        .wf-label { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.6px; text-transform:uppercase; }
        .wf-btn { font-family:'IBM Plex Mono',sans-serif; font-size:13px; font-weight:600; letter-spacing:0.4px; }
        @media (max-width:768px){ .wf-container{padding:0 1.25rem;} }
        .wf-hero { background:${WF.black}; color:${WF.cream}; padding:4rem 0 5rem; position:relative; overflow:hidden; }
        .wf-hero h1 { font-size:clamp(2.5rem,5.5vw,4.5rem); line-height:1.05; color:${WF.cream}; }
        .wf-hero p { color:rgba(226,220,207,0.72); font-size:1.125rem; line-height:1.7; max-width:44rem; margin:1.5rem 0 2.5rem; }
        .wf-btn-primary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:${WF.cream}; color:${WF.black}; text-decoration:none; border:none; cursor:pointer; transition:transform .2s, box-shadow .2s; }
        .wf-btn-primary:hover { transform:translateY(-2px); box-shadow:0 10px 30px rgba(226,220,207,0.25); }
        .wf-btn-secondary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:transparent; color:${WF.cream}; text-decoration:none; border:1px solid rgba(226,220,207,0.3); cursor:pointer; transition:background .2s, border-color .2s; }
        .wf-btn-secondary:hover { background:rgba(226,220,207,0.08); border-color:${WF.cream}; }
        .wf-hero > .wf-container { position:relative; z-index:1; }
        /* Hero text entrance */
        .fq-anim-label { animation: fqLabelIn 0.8s cubic-bezier(0.22,1,0.36,1) 0.35s both; }
        .fq-line { display:block; overflow:hidden; padding-bottom:0.12em; margin-bottom:-0.12em; }
        .fq-line-in { display:inline-block; animation: fqLineUp 1s cubic-bezier(0.22,1,0.36,1) 0.45s both; }
        .fq-fade { animation: fqFadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both; animation-delay: var(--d, 0.66s); }
        @keyframes fqLabelIn { from { opacity:0; letter-spacing:3.4px; transform:translateY(6px); } to { opacity:1; letter-spacing:1.6px; transform:none; } }
        @keyframes fqLineUp { from { opacity:0; transform:translateY(115%); } to { opacity:1; transform:translateY(0); } }
        @keyframes fqFadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:none; } }

        /* ── FAQ section ── */
        .fq-main { background:${WF.paper}; padding:5rem 0 6rem; }
        .fq-wrap { max-width:1180px; margin:0 auto; padding:0 1.5rem; }
        .fq-grid { display:grid; grid-template-columns:300px minmax(0, 1fr); gap:3.25rem; align-items:start; }
        .fq-side { position:sticky; top:104px; display:flex; flex-direction:column; gap:1.25rem; }

        /* search */
        .fq-search { position:relative; }
        .fq-search svg { position:absolute; left:14px; top:50%; transform:translateY(-50%); color:rgba(7,3,3,0.4); pointer-events:none; }
        .fq-search input { width:100%; box-sizing:border-box; padding:13px 40px 13px 40px; border-radius:10px; border:1px solid rgba(7,3,3,0.14); background:${WF.white}; color:${WF.black}; font-family:'Inter',sans-serif; font-size:0.9rem; outline:none; transition:border-color .2s, box-shadow .2s; }
        .fq-search input::placeholder { color:rgba(7,3,3,0.38); }
        .fq-search input:focus { border-color:${WF.black}; box-shadow:0 0 0 3px rgba(76,224,167,0.4); }
        .fq-search-clear { position:absolute; right:8px; top:50%; transform:translateY(-50%); width:28px; height:28px; border-radius:50%; border:0; background:rgba(7,3,3,0.06); color:${WF.black}; font-size:12px; line-height:1; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:background .2s; }
        .fq-search-clear:hover { background:rgba(7,3,3,0.12); }

        /* categories */
        .fq-cats-label { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.2px; text-transform:uppercase; color:rgba(7,3,3,0.42); margin-bottom:-0.5rem; }
        .fq-cats { display:flex; flex-direction:column; gap:.25rem; }
        .fq-cat { display:flex; align-items:center; justify-content:space-between; gap:1rem; width:100%; padding:.72rem .9rem; border:0; border-radius:10px; background:transparent; cursor:pointer; font-family:'Geist',sans-serif; font-size:13.5px; font-weight:500; color:rgba(7,3,3,0.68); text-align:left; transition:background .2s, color .2s; }
        .fq-cat:hover { background:rgba(7,3,3,0.045); color:${WF.black}; }
        .fq-cat.active { background:${WF.black}; color:${WF.cream}; }
        .fq-cat-n { font-family:'IBM Plex Mono',monospace; font-size:11px; opacity:.55; }
        .fq-cat.active .fq-cat-n { color:${WF.green}; opacity:1; }
        .fq-cat:focus-visible, .fq-btn:focus-visible, .fq-q:focus-visible, .fq-empty-btn:focus-visible, .fq-search-clear:focus-visible { outline:2px solid ${WF.green}; outline-offset:2px; }

        /* help card */
        .fq-help { position:relative; overflow:hidden; background:${WF.dark}; color:${WF.cream}; border-radius:18px; padding:1.75rem 1.6rem 1.6rem; }
        .fq-help::before { content:""; position:absolute; width:240px; height:240px; right:-90px; top:-110px; border-radius:50%; background:radial-gradient(circle, rgba(76,224,167,0.22), transparent 70%); pointer-events:none; }
        .fq-help-label { position:relative; font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.6px; text-transform:uppercase; color:${WF.green}; display:block; margin-bottom:.75rem; }
        .fq-help h3 { position:relative; font-family:'Lora',serif; font-size:1.4rem; font-weight:600; line-height:1.2; color:${WF.cream}; margin:0 0 .6rem; }
        .fq-help p { position:relative; color:rgba(226,220,207,0.68); font-size:.9rem; line-height:1.7; margin:0 0 1.3rem; }
        .fq-help .fq-btn-primary { position:relative; width:100%; justify-content:center; padding:13px 18px; border-radius:8px; background:${WF.green}; color:${WF.black}; font-family:'IBM Plex Mono',monospace; font-size:12.5px; font-weight:600; letter-spacing:.4px; }
        .fq-help .fq-btn-primary:hover { box-shadow:0 12px 26px rgba(76,224,167,0.3); }
        .fq-help-links { position:relative; margin-top:1.15rem; padding-top:1rem; border-top:1px solid rgba(226,220,207,0.12); display:flex; flex-direction:column; gap:.4rem; font-family:'Inter',sans-serif; font-size:.86rem; }
        .fq-help-links a { color:${WF.cream}; text-decoration:none; width:fit-content; border-bottom:1px solid transparent; transition:border-color .2s; }
        .fq-help-links a:hover { border-color:${WF.green}; }
        .fq-help-links span { color:rgba(226,220,207,0.5); font-size:.8rem; }

        /* results */
        .fq-results-head { display:flex; align-items:baseline; justify-content:space-between; gap:1rem; margin-bottom:1.25rem; }
        .fq-results-head h2 { font-family:'Lora',serif; font-size:1.45rem; font-weight:600; color:${WF.black}; line-height:1.2; margin:0; }
        .fq-results-head span { font-family:'IBM Plex Mono',monospace; font-size:11.5px; color:rgba(7,3,3,0.48); white-space:nowrap; }
        .fq-group { margin-bottom:2rem; }
        .fq-group:last-child { margin-bottom:0; }
        .fq-group-title { display:flex; align-items:center; gap:.65rem; font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.4px; text-transform:uppercase; color:rgba(7,3,3,0.5); margin:0 0 .8rem; }
        .fq-group-title i { width:6px; height:6px; border-radius:50%; background:${WF.green}; flex-shrink:0; }
        .fq-list { display:flex; flex-direction:column; gap:.65rem; }
        .fq-item { background:${WF.white}; border:1px solid rgba(7,3,3,0.08); border-radius:14px; transition:border-color .25s, box-shadow .25s, background .25s; }
        .fq-item:hover { border-color:rgba(7,3,3,0.18); }
        .fq-item.open { border-color:rgba(7,3,3,0.35); box-shadow:0 10px 28px rgba(7,3,3,0.07); }
        .fq-q-wrap { margin:0; }
        .fq-q { width:100%; display:flex; justify-content:space-between; align-items:center; gap:1.1rem; padding:1.15rem 1.3rem; background:transparent; border:0; border-radius:14px; cursor:pointer; text-align:left; font:inherit; }
        .fq-q-text { font-family:'Lora',serif; font-weight:600; font-size:1.06rem; line-height:1.35; color:${WF.black}; }
        .fq-icon { width:32px; height:32px; border-radius:50%; border:1px solid rgba(7,3,3,0.14); display:flex; align-items:center; justify-content:center; flex-shrink:0; color:${WF.black}; transition:transform .3s cubic-bezier(0.22,1,0.36,1), background .25s, border-color .25s, color .25s; }
        .fq-item.open .fq-icon { background:${WF.green}; border-color:${WF.green}; transform:rotate(45deg); }
        .fq-a { display:grid; grid-template-rows:0fr; transition:grid-template-rows .34s cubic-bezier(0.22,1,0.36,1); }
        .fq-item.open .fq-a { grid-template-rows:1fr; }
        .fq-a-inner { overflow:hidden; }
        .fq-a p { margin:0; padding:0 1.3rem 1.3rem; font-family:'Inter',sans-serif; font-size:.95rem; line-height:1.8; color:#5a5a5a; max-width:64ch; }
        .fq-empty { background:${WF.white}; border:1px dashed rgba(7,3,3,0.18); border-radius:14px; padding:2.5rem 1.5rem; text-align:center; }
        .fq-empty p { font-family:'Lora',serif; font-size:1.1rem; color:${WF.black}; margin:0 0 1rem; }
        .fq-empty-btn { display:inline-flex; font-family:'IBM Plex Mono',monospace; font-size:12.5px; font-weight:600; letter-spacing:.4px; padding:11px 20px; border-radius:8px; border:1px solid rgba(7,3,3,0.2); background:transparent; color:${WF.black}; cursor:pointer; transition:border-color .2s, background .2s; }
        .fq-empty-btn:hover { border-color:${WF.black}; background:rgba(7,3,3,0.04); }

        @media (max-width: 980px) {
          .fq-grid { grid-template-columns:1fr; gap:2rem; }
          .fq-side { position:static; }
          .fq-cats { flex-direction:row; flex-wrap:wrap; gap:.5rem; }
          .fq-cat { width:auto; padding:8px 14px; gap:.5rem; border:1px solid rgba(7,3,3,0.12); border-radius:999px; font-size:12.5px; }
          .fq-cat.active { border-color:${WF.black}; }
        }
        @media (max-width: 768px) {
          .fq-main { padding:3.25rem 0 4rem; }
          .fq-wrap { padding:0 1.25rem; }
          .fq-q { padding:1rem 1.05rem; }
          .fq-q-text { font-size:1rem; }
          .fq-a p { padding:0 1.05rem 1.15rem; }
          .fq-help { padding:1.5rem 1.35rem 1.4rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fq-anim-label, .fq-line-in, .fq-fade { animation:none !important; opacity:1 !important; transform:none !important; }
          .fq-a, .fq-icon, .fq-item, .fq-cat { transition:none; }
        }
      `}</style>

      <div className="wf-page">
        <ScrollReveal />
        <Navbar onBookClick={() => setBookOpen(true)} />
        <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.flatMap((c) => c.items).map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })) }) }} />

        {/* Hero */}
        <section className="wf-hero">
          <div className="wf-container">
            <span className="wf-label fq-anim-label" style={{ color: WF.green, display: 'block', marginBottom: '1.5rem' }}>
              Help Centre
            </span>
            <h1>
              <span className="fq-line">
                <span className="fq-line-in">
                  Frequently Asked <em style={{ fontStyle: 'italic', color: WF.cream }}>Questions</em>
                </span>
              </span>
            </h1>
            <p className="fq-fade" style={{ '--d': '0.66s' } as React.CSSProperties}>
              Everything you need to know about SMIC360 and our services. Can&apos;t find the answer?
              Contact us directly.
            </p>
            <div className="fq-fade" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', '--d': '0.78s' } as React.CSSProperties}>
              <button onClick={() => setBookOpen(true)} className="wf-btn wf-btn-primary">
                Book a free call
              </button>
              <Link href="/contact" className="wf-btn wf-btn-secondary">
                Send us a message
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="fq-main">
          <div className="fq-wrap">
            <div className="fq-grid">
              {/* Sidebar */}
              <aside className="fq-side">
                <div className="fq-search">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-3.5-3.5" />
                  </svg>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search questions…"
                    aria-label="Search questions"
                  />
                  {query && (
                    <button type="button" className="fq-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                      ✕
                    </button>
                  )}
                </div>

                <span className="fq-cats-label">Topics</span>
                <div className="fq-cats" role="group" aria-label="FAQ topics">
                  <button
                    type="button"
                    className={`fq-cat${activeCat === 'All' ? ' active' : ''}`}
                    onClick={() => pickCategory('All')}
                    aria-pressed={activeCat === 'All'}
                  >
                    <span>All questions</span>
                    <span className="fq-cat-n">{totalQuestions}</span>
                  </button>
                  {faqs.map((g) => (
                    <button
                      key={g.category}
                      type="button"
                      className={`fq-cat${activeCat === g.category ? ' active' : ''}`}
                      onClick={() => pickCategory(g.category)}
                      aria-pressed={activeCat === g.category}
                    >
                      <span>{g.category}</span>
                      <span className="fq-cat-n">{g.items.length}</span>
                    </button>
                  ))}
                </div>

                <div className="fq-help">
                  <span className="fq-help-label">Need a hand?</span>
                  <h3>Can&apos;t find your answer?</h3>
                  <p>
                    Our team is available Monday–Friday, 8:00 AM – 4:00 PM. We reply within 2 business hours.
                  </p>
                  <button type="button" onClick={() => setBookOpen(true)} className="wf-btn fq-btn-primary">
                    Book a consultation
                  </button>
                  <div className="fq-help-links">
                    <a href="mailto:christie@smic360.com">christie@smic360.com</a>
                    <a href="tel:+233203361155">020 336 1155</a>
                    <a href="tel:+233541665108">054 166 5108</a>
                    <span>Verostina House, Community 18, Spintex Road, Accra</span>
                  </div>
                </div>
              </aside>

              {/* Questions */}
              <div>
                <div className="fq-results-head">
                  <h2>{activeCat === 'All' ? 'All questions' : activeCat}</h2>
                  <span>
                    {total} {total === 1 ? 'question' : 'questions'}
                    {term ? ` for “${query.trim()}”` : ''}
                  </span>
                </div>

                {filtered.map((group) => (
                  <div key={group.category} className="fq-group">
                    {activeCat === 'All' && (
                      <p className="fq-group-title">
                        <i aria-hidden="true" />
                        {group.category}
                      </p>
                    )}
                    <div className="fq-list">
                      {group.items.map((item) => {
                        flatIndex += 1;
                        const idx = flatIndex;
                        const isOpen = openKey === item.q;
                        return (
                          <div key={item.q} className={`fq-item${isOpen ? ' open' : ''}`}>
                            <h3 className="fq-q-wrap">
                              <button
                                type="button"
                                id={`fq-q-${idx}`}
                                className="fq-q"
                                onClick={() => toggle(item.q)}
                                aria-expanded={isOpen}
                                aria-controls={`fq-a-${idx}`}
                              >
                                <span className="fq-q-text">{item.q}</span>
                                <span className="fq-icon" aria-hidden="true">
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                                    <path d="M12 5v14M5 12h14" />
                                  </svg>
                                </span>
                              </button>
                            </h3>
                            <div
                              id={`fq-a-${idx}`}
                              className="fq-a"
                              role="region"
                              aria-labelledby={`fq-q-${idx}`}
                              aria-hidden={!isOpen}
                            >
                              <div className="fq-a-inner">
                                <p>{item.a}</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {total === 0 && (
                  <div className="fq-empty">
                    <p>No questions match “{query.trim()}”.</p>
                    <button
                      type="button"
                      className="fq-empty-btn"
                      onClick={() => {
                        setQuery('');
                        setActiveCat('All');
                      }}
                    >
                      Clear search
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <ChatPanel />
        <Footer onBookClick={() => setBookOpen(true)} />
      </div>
    </>
  );
}
