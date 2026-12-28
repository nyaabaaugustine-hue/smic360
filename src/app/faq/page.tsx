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
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLE;
    document.querySelector('meta[name="description"]')?.setAttribute('content', PAGE_DESC);
  }, []);

  const toggle = (key: string) => setOpenIndex(openIndex === key ? null : key);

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
        .wf-btn-primary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:${WF.cream}; color:${WF.black}; text-decoration:none; border:none; cursor:pointer; transition:transform .2s, box-shadow .2s; }
        .wf-btn-primary:hover { transform:translateY(-2px); box-shadow:0 10px 30px rgba(226,220,207,0.25); }
        .wf-btn-secondary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:transparent; color:${WF.cream}; text-decoration:none; border:1px solid rgba(226,220,207,0.3); cursor:pointer; transition:background .2s, border-color .2s; }
        .wf-btn-secondary:hover { background:rgba(226,220,207,0.08); border-color:${WF.cream}; }
        .wf-faq-group { margin-bottom:3rem; }
        .wf-faq-group h2 { font-size:1.5rem; margin-bottom:1.25rem; padding-bottom:.75rem; border-bottom:2px solid ${WF.green}; display:inline-block; }
        .wf-faq-item { border:1px solid rgba(7,3,3,0.1); border-radius:4px; overflow:hidden; margin-bottom:.75rem; transition:border-color .2s; }
        .wf-faq-item.open { border-color:${WF.green}; box-shadow:0 4px 16px rgba(7,3,3,0.06); }
        .wf-faq-q { width:100%; display:flex; justify-content:space-between; align-items:center; padding:1.1rem 1.4rem; background:transparent; border:none; cursor:pointer; text-align:left; gap:1rem; transition:background .2s; }
        .wf-faq-q:hover { background:rgba(7,3,3,0.03); }
        .wf-faq-q span:first-child { font-family:'Lora',serif; font-weight:600; font-size:1.05rem; color:${WF.black}; line-height:1.3; }
        .wf-faq-a { padding:0 1.4rem 1.25rem; font-size:0.95rem; color:#5a5a5a; line-height:1.75; }
        .wf-faq-plus { font-size:1.5rem; color:${WF.green}; flex-shrink:0; transition:transform .2s; font-weight:300; }
        .wf-cta { background:${WF.black}; color:${WF.cream}; padding:6rem 0; text-align:center; }
        .wf-cta h2 { font-size:clamp(2rem,4vw,3.25rem); color:${WF.cream}; margin-bottom:1rem; }
        .wf-cta p { color:rgba(226,220,207,0.65); max-width:36rem; margin:0 auto 2rem; line-height:1.7; }
      `}</style>

      <div className="wf-page">
        <ScrollReveal />
        <Navbar onBookClick={() => setBookOpen(true)} />
        <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.flatMap((c) => c.items).map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })) }) }} />

        {/* Hero */}
        <section className="wf-hero">
          <div className="wf-container">
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: '1.5rem' }}>
              Help Centre
            </span>
            <h1>
              Frequently Asked <em style={{ fontStyle: 'italic', color: WF.cream }}>Questions</em>
            </h1>
            <p>
              Everything you need to know about SMIC360 and our services. Can&apos;t find the answer?
              Contact us directly.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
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
        <section className="wf-section" style={{ background: WF.paper }}>
          <div className="wf-container" style={{ maxWidth: '56rem' }}>
            {faqs.map((group, gi) => (
              <div key={gi} className="wf-faq-group">
                <h2>{group.category}</h2>
                <div>
                  {group.items.map((item, ii) => {
                    const key = `${gi}-${ii}`;
                    const isOpen = openIndex === key;
                    return (
                      <div key={ii} className={`wf-faq-item${isOpen ? ' open' : ''}`}>
                        <button className="wf-faq-q" onClick={() => toggle(key)} aria-expanded={isOpen}>
                          <span>{item.q}</span>
                          <span className="wf-faq-plus" style={{ transform: isOpen ? 'rotate(45deg)' : 'none' }}>+</span>
                        </button>
                        {isOpen && <div className="wf-faq-a">{item.a}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Still have questions */}
            <div style={{ background: WF.black, borderRadius: 4, padding: '3rem 2.5rem', textAlign: 'center', marginTop: '2rem' }}>
              <h3 style={{ fontFamily: "'Lora', serif", fontSize: '1.75rem', color: WF.cream, marginBottom: '.75rem' }}>
                Still have a question?
              </h3>
              <p style={{ color: 'rgba(226,220,207,0.6)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.7 }}>
                Our team is available Monday–Friday, 8:00 AM – 4:00 PM. We will get back to you within 2
                business hours. You can also reach us on 020 336 1155 | 054 166 5108 or email
                christie@smic360.com.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button onClick={() => setBookOpen(true)} className="wf-btn wf-btn-primary">
                  Book a consultation
                </button>
                <Link href="/contact" className="wf-btn wf-btn-secondary">
                  Send us a message
                </Link>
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
