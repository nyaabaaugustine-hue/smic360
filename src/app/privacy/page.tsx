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
  { title: '1. Information We Collect', body: `We collect information you provide directly to us, including your name, email address, phone number, company name, and any messages you send through our contact, booking, newsletter, property enquiry, or account request forms. If you use the website chat assistant, we receive the messages you send. We may also collect limited technical information such as your IP address, browser type, and pages visited. We do not ask for sensitive personal data through this website.` },
  { title: '2. How We Use Your Information', body: `We use the information we collect to respond to your enquiries, process consultation, booking, and property requests, send you updates about our services where you have asked for them, operate and improve our website, and comply with our legal obligations. Under the Data Protection Act, 2012 (Act 843), we rely on your consent, our legitimate interests in running our business, and legal obligations where they apply. We do not sell your personal data.` },
  { title: '3. Sharing and Data Processors', body: `We share data only where needed to run this website or deliver our services. This may include:\n\n• Cloudinary — image delivery.\n• Google Fonts — font delivery.\n• Google Analytics 4 — website analytics, loaded only if analytics cookies are enabled and you accept non-essential cookies.\n• Google Maps — embedded map on the contact page, loaded only when you click "Load Google Map".\n• WhatsApp (Meta) — only when you choose to open a WhatsApp chat.\n• xAI (Grok) — powers the AI chat assistant if enabled; messages you send to the assistant are processed by this provider.\n• Our website hosting and email providers — to host the site and deliver form emails.\n\nWe may also disclose information if required by law or to protect our rights.` },
  { title: '4. International Transfers', body: `Some service providers above may process data outside Ghana. Where this happens, we take reasonable steps to ensure your data receives an appropriate level of protection, including using providers that apply contractual data protection safeguards.` },
  { title: '5. Data Retention', body: `We retain personal data only for as long as necessary to fulfil the purposes for which it was collected, or as required by applicable law. Consultation and contact form submissions are retained for up to 24 months, after which they are securely deleted, unless a longer period is needed to deal with your request or meet a legal obligation.` },
  { title: '6. Cookies and Consent', body: `We use essential browser storage to run this site and save your cookie choice. Analytics cookies load only after you accept non-essential cookies. You can accept, reject, or change your choice at any time using the Cookie Settings link in the footer. See our Cookie Policy for details.` },
  { title: '7. Your Rights', body: `Under Act 843 you may ask for access to the personal data we hold about you, ask us to correct or delete it, object to certain uses, and withdraw consent at any time. To exercise these rights, contact us at info@smic360.com. We aim to respond within 14 business days. You may also complain to the Data Protection Commission of Ghana if you believe your data has been handled unlawfully.` },
  { title: '8. Security', body: `We use reasonable technical and organisational measures to protect your personal data from unauthorised access, disclosure, or alteration. No method of transmission over the internet is completely secure, and we cannot guarantee absolute security.` },
  { title: '9. Children', body: `Our website and services are intended for businesses and adults. We do not knowingly collect personal data from children. If you believe a child has sent us personal data, contact us so we can delete it.` },
  { title: '10. Changes to This Policy', body: `We may update this Privacy Policy from time to time. When we do, we will update the last updated date at the top of this page. We encourage you to review this policy periodically.` },
  { title: '11. Contact Us', body: `If you have questions about this Privacy Policy or our data practices, please contact:\n\nSMIC360 Limited\n1st Floor, Verostina House, Opp. DSTV Office, Comm. 18, Off Spintex Road, Accra\nEmail: info@smic360.com\nPhone: 024 478 3099` },
];

export default function PrivacyPage() {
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
            <h1>Privacy <em style={{ fontStyle: 'italic', color: WF.cream }}>Policy</em></h1>
            <p>Effective Date: January 1, 2025 &nbsp;|&nbsp; Last Updated: December 2026</p>
          </div>
        </section>

        <section className="wf-section" style={{ background: WF.paper }}>
          <div className="wf-container" style={{ maxWidth: '52rem' }}>
            <p style={{ fontSize: '1rem', color: '#5a5a5a', lineHeight: 1.8, marginBottom: '2.5rem', padding: '1.25rem 1.5rem', background: WF.sand, borderLeft: `4px solid ${WF.green}`, borderRadius: '0 4px 4px 0' }}>
              SMIC360 Limited (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your personal information and your right to privacy. This policy explains how we collect, use, and protect data when you visit our website or engage with our services.
            </p>
            {sections.map((sec, i) => (
              <div key={i} style={{ marginBottom: '2.25rem' }}>
                <h2 style={{ fontFamily: "'Lora', serif", fontSize: '1.35rem', fontWeight: 600, color: WF.black, marginBottom: '.6rem' }}>{sec.title}</h2>
                <p style={{ fontSize: '0.95rem', color: '#5a5a5a', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{sec.body}</p>
              </div>
            ))}
            <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/terms" className="wf-btn" style={{ color: WF.black, textDecoration: 'none', borderBottom: `1px solid ${WF.black}`, paddingBottom: 2 }}>Terms of Service</Link>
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
