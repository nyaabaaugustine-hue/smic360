'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { clImg } from '@/components/ui/cloudinary';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';

const WF = { black:'#070303', dark:'#0e0b0a', cream:'#e2dccf', paper:'#fdfaf8', sand:'#eae5e1', white:'#ffffff', green:'#4ce0a7' };

const sections = [
  { title: '1. Acceptance of Terms', body: `By accessing or using the SMIC360 Limited website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our services.` },
  { title: '2. Services', body: `SMIC360 Limited provides Advertising & Marketing, Real Estate Development, and Procurement & Supply Chain services. The specific scope, deliverables, timeline, and fees for each engagement are defined in a separate Service Agreement or Proposal agreed upon by both parties.` },
  { title: '3. Intellectual Property', body: `All content on this website — including text, graphics, logos, and images — is the property of SMIC360 Limited and is protected by Ghanaian and international copyright laws. Creative work produced for clients becomes the property of the client upon full payment unless otherwise agreed in writing.` },
  { title: '4. Client Obligations', body: `Clients agree to provide accurate information, timely feedback, and any materials needed to deliver the agreed services. Delays caused by client actions may affect project timelines and may be subject to additional charges as outlined in the Service Agreement.` },
  { title: '5. Payment Terms', body: `Payment terms are as outlined in each project proposal or Service Agreement. SMIC360 reserves the right to pause or discontinue services where payments are overdue by more than 14 days after the agreed due date, without prejudice to any amounts owed.` },
  { title: '6. Limitation of Liability', body: `To the maximum extent permitted by law, SMIC360 Limited shall not be liable for any indirect, incidental, or consequential damages arising out of the use of our services. Our total liability in any matter relating to a specific service engagement shall not exceed the total fees paid for that engagement.` },
  { title: '7. Confidentiality', body: `Both parties agree to treat all proprietary business information shared during an engagement as confidential and not to disclose it to third parties without prior written consent, except as required by law.` },
  { title: '8. Termination', body: `Either party may terminate a service agreement by giving 14 days written notice. In such cases, the client is liable for all work completed up to the termination date. SMIC360 may terminate immediately in cases of material breach or non-payment.` },
  { title: '9. Governing Law', body: `These Terms of Service are governed by the laws of the Republic of Ghana. Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts of Ghana.` },
  { title: '10. Refund and Cancellation', body: `Deposits, cancellation, and refund terms for paid services are set out in the applicable proposal or Service Agreement. Where a proposal or Service Agreement does not state these terms, cancellation and refund requests are handled in line with applicable Ghanaian consumer protection law. Nothing in these Terms limits rights you have under mandatory law.` },
  { title: '11. Changes to These Terms', body: `We reserve the right to modify these Terms at any time. Updated terms will be posted on this page with a new effective date. Continued use of our services following any changes constitutes your acceptance of the new terms.` },
  { title: '12. Contact', body: `Questions about these Terms can be sent to info@smic360.com or to SMIC360 Limited, 1st Floor, Verostina House, Opp. DSTV Office, Comm. 18, Off Spintex Road, Accra.` },
];

export default function TermsPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const openBook = () => setBookOpen(true);

  return (
    <>
      <style>{`
        .wf-page h1,.wf-page h2,.wf-page h3 { font-family:'Lora',serif; font-weight:600; letter-spacing:-0.01em; }
        .wf-label { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.6px; text-transform:uppercase; }
        .wf-btn { font-family:'IBM Plex Mono',sans-serif; font-size:13px; font-weight:600; letter-spacing:0.4px; }
        .wf-hero { background:${WF.black}; color:${WF.cream}; padding:4rem 0 5rem; }
        .wf-hero h1 { font-size:clamp(2.5rem,5.5vw,4.5rem); line-height:1.05; color:${WF.cream}; }
        .wf-hero p { color:rgba(226,220,207,0.72); font-size:1.125rem; line-height:1.7; max-width:44rem; margin:1.5rem 0 0; }
        .wf-btn-primary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:${WF.cream}; color:${WF.black}; text-decoration:none; border:none; cursor:pointer; transition:transform .2s, box-shadow .2s; }
        .wf-btn-primary:hover { transform:translateY(-2px); box-shadow:0 10px 30px rgba(226,220,207,0.25); }
        .wf-btn-secondary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:transparent; color:${WF.cream}; text-decoration:none; border:1px solid rgba(226,220,207,0.3); cursor:pointer; transition:background .2s, border-color .2s; }
        .wf-btn-secondary:hover { background:rgba(226,220,207,0.08); border-color:${WF.cream}; }
        @media (max-width:768px){ .wf-container{padding:0 1.25rem;} }
        .wf-section { padding: 5rem 0; }
        .wf-cta { background:${WF.black}; color:${WF.cream}; padding:6rem 0; text-align:center; }
        .wf-cta h2 { font-size:clamp(2rem,4vw,3.25rem); color:${WF.cream}; margin-bottom:1rem; }
        .wf-cta p { color:rgba(226,220,207,0.65); max-width:36rem; margin:0 auto 2rem; line-height:1.7; }
      `}</style>

      <div className="wf-page">
        <ScrollReveal />
        <Navbar onBookClick={openBook} />
        <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

        <section className="wf-hero">
          <div className="wf-container">
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: '1.5rem' }}>Legal</span>
            <h1>Terms of <em style={{ fontStyle: 'italic', color: WF.cream }}>Service</em></h1>
            <p>Effective Date: January 1, 2025 &nbsp;|&nbsp; Last Updated: December 2026</p>
          </div>
        </section>

        <section className="wf-section" style={{ background: WF.paper }}>
          <div className="wf-container" style={{ maxWidth: '52rem' }}>
            <p style={{ fontSize: '1rem', color: '#5a5a5a', lineHeight: 1.8, marginBottom: '2.5rem', padding: '1.25rem 1.5rem', background: WF.sand, borderLeft: `4px solid ${WF.green}`, borderRadius: '0 4px 4px 0' }}>
              Please read these Terms of Service carefully before engaging SMIC360 Limited for any services. These terms form a binding legal agreement between you and SMIC360 Limited, a company registered under the laws of Ghana.
            </p>
            {sections.map((sec, i) => (
              <div key={i} style={{ marginBottom: '2.25rem' }}>
                <h2 style={{ fontFamily: "'Lora', serif", fontSize: '1.35rem', fontWeight: 600, color: WF.black, marginBottom: '.6rem' }}>{sec.title}</h2>
                <p style={{ fontSize: '0.95rem', color: '#5a5a5a', lineHeight: 1.8 }}>{sec.body}</p>
              </div>
            ))}
            <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/privacy" className="wf-btn" style={{ color: WF.black, textDecoration: 'none', borderBottom: `1px solid ${WF.black}`, paddingBottom: 2 }}>Privacy Policy</Link>
              <Link href="/contact" className="wf-btn wf-btn-primary" style={{ background: WF.black, color: WF.cream }}>Contact Us</Link>
            </div>
          </div>
        </section>

        <section className="wf-cta" style={{ position: 'relative', overflow: 'hidden' }}>
          <Image src={clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777694366/hp_nukt5i.jpg', 1200)} alt="" fill sizes="100vw" loading="lazy" style={{ objectFit: 'cover', zIndex: 0 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,3,3,0.78), rgba(7,3,3,0.92))', zIndex: 1 }} />
          <div className="wf-container" style={{ position: 'relative', zIndex: 2 }}>
            <h2>Ready to get started?</h2>
            <p>Talk it through with the partner who would lead the work.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={openBook} className="wf-btn wf-btn-primary">Book a free call</button>
              <Link href="/contact" className="wf-btn wf-btn-secondary">Get in touch</Link>
            </div>
          </div>
        </section>

        <ChatPanel />
        <Footer onBookClick={openBook} />
      </div>
    </>
  );
}
