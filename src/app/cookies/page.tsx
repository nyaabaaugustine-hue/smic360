'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';

const WF = { black:'#070303', dark:'#0e0b0a', cream:'#e2dccf', paper:'#fdfaf8', sand:'#eae5e1', white:'#ffffff', green:'#4ce0a7' };

const sections = [
  { title: '1. What Are Cookies and Similar Technologies', body: `Cookies are small text files stored on your device by a website. We also use browser local storage, which works in a similar way but keeps data inside your browser. This policy explains what we use, why, and how you can control it.` },
  { title: '2. Essential Storage (Always Active)', body: `These items are needed for the site to work and to remember your privacy choice. They do not track you across other websites.\n\n• smic360_cookie_consent (local storage) — saves your cookie choice so we do not ask again. Kept until you clear your browser storage.\n• smic-theme (local storage) — saves the display theme.\n• smic-booking-requests (local storage) — keeps a record of booking slots you request in this browser, to help prevent duplicate requests. Kept until you clear your browser storage.` },
  { title: '3. Analytics Cookies (Only With Consent)', body: `If analytics is enabled on this website, we use Google Analytics 4, provided by Google LLC. These cookies load only after you click \"Accept All\". They help us understand how pages are used (for example pages viewed, device and browser type, approximate location, and IP address). Google Analytics uses cookies such as _ga and _ga_<container-id>, which typically expire after up to 2 years. We do not send names, email addresses, or phone numbers to Google Analytics. You can withdraw consent at any time and we will stop loading analytics; see section 6.` },
  { title: '4. Marketing Cookies', body: `We do not currently use advertising or marketing cookies, pixels, or retargeting tools on this website. If we add any, we will update this policy and load them only after you give consent.` },
  { title: '5. Third-Party Content and Requests', body: `Some content is delivered by third parties. When your browser loads it, the provider may receive your IP address and device information, and may set its own cookies.\n\n• Google Fonts — fonts are loaded from Google servers when you open the site.\n• Cloudinary — images are delivered from Cloudinary's servers.\n• ui-avatars.com — placeholder avatar images may be requested from this service.\n• Google Maps — the map on our contact page does NOT load until you click \"Load Google Map\". After you load it, Google may set cookies and receive your IP address.\n• WhatsApp (Meta) — WhatsApp buttons are links only. Nothing is sent to WhatsApp unless you click a link and continue to WhatsApp.\n• AI chat assistant — messages you send are processed on our server and by xAI (Grok) where the assistant is enabled. See our Privacy Policy for details.\n\nWe do not control third-party cookies. Please review the relevant provider's privacy policy for more information.` },
  { title: '6. How to Manage or Withdraw Consent', body: `When you first visit, you can choose \"Accept All\" or \"Essential Only\". To change or withdraw your choice later, click \"Cookie Settings\" in the website footer. The banner will reopen and you can accept or reject non-essential cookies again. You can also block or delete cookies and site data in your browser settings; some site features may then not work correctly. Withdrawing consent does not affect the lawfulness of processing before withdrawal.` },
  { title: '7. Changes and Contact', body: `We may update this Cookie Policy when our website or the law changes. The last updated date will show at the top of this page. Questions can be sent to info@smic360.com or SMIC360 Limited, 1st Floor, Verostina House, Opp. DSTV Office, Comm. 18, Off Spintex Road, Accra. See also our Privacy Policy and Terms of Service.` },
];

export default function CookiesPage() {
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
        .wf-cta { background:${WF.black}; color:${WF.cream}; padding:6rem 0; text-align:center; }
        .wf-cta h2 { font-size:clamp(2rem,4vw,3.25rem); color:${WF.cream}; margin-bottom:1rem; }
        .wf-cta p { color:rgba(226,220,207,0.65); max-width:36rem; margin:0 auto 2rem; line-height:1.7; }
        .wf-section { padding: 5rem 0; }
        @media (max-width:768px){ .wf-container{padding:0 1.25rem;} }
      `}</style>

      <div className="wf-page">
        <ScrollReveal />
        <Navbar onBookClick={openBook} />
        <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

        <section className="wf-hero">
          <div className="wf-container">
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: '1.5rem' }}>Legal</span>
            <h1>Cookie <em style={{ fontStyle: 'italic', color: WF.cream }}>Policy</em></h1>
            <p>Last Updated: December 2026</p>
          </div>
        </section>

        <section className="wf-section" style={{ background: WF.paper }}>
          <div className="wf-container" style={{ maxWidth: '52rem' }}>
            <p style={{ fontSize: '1rem', color: '#5a5a5a', lineHeight: 1.8, marginBottom: '2.5rem', padding: '1.25rem 1.5rem', background: WF.sand, borderLeft: `4px solid ${WF.green}`, borderRadius: '0 4px 4px 0' }}>
              This policy explains how SMIC360 Limited uses cookies and similar storage on www.smic360.com, and how you can control them. It should be read together with our Privacy Policy.
            </p>
            {sections.map((sec, i) => (
              <div key={i} style={{ marginBottom: '2.25rem' }}>
                <h2 style={{ fontFamily: "'Lora', serif", fontSize: '1.35rem', fontWeight: 600, color: WF.black, marginBottom: '.6rem' }}>{sec.title}</h2>
                <p style={{ fontSize: '0.95rem', color: '#5a5a5a', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{sec.body}</p>
              </div>
            ))}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2.5rem' }}>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('smic:open-cookie-settings'))}
                className="wf-btn"
                style={{ padding: '14px 24px', borderRadius: 4, background: WF.black, color: WF.cream, border: 'none', cursor: 'pointer' }}
              >
                Open Cookie Settings
              </button>
              <Link href="/privacy" className="wf-btn" style={{ padding: '14px 24px', borderRadius: 4, background: 'transparent', color: WF.black, border: `1px solid ${WF.black}`, textDecoration: 'none' }}>
                Privacy Policy
              </Link>
              <Link href="/terms" className="wf-btn" style={{ padding: '14px 24px', borderRadius: 4, background: 'transparent', color: WF.black, border: `1px solid ${WF.black}`, textDecoration: 'none' }}>
                Terms of Service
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
