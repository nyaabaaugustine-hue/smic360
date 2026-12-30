'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';
import { trackLead } from '@/lib/analytics';

const WF = {
  black: '#070303',
  dark: '#0e0b0a',
  cream: '#e2dccf',
  paper: '#fdfaf8',
  sand: '#eae5e1',
  white: '#ffffff',
  green: '#4ce0a7',
};

export default function ContactPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const openBook = () => setBookOpen(true);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (String(formData.get('_gotcha') || '').trim()) {
      setSubmitted(true);
      setLoading(false);
      return;
    }
    try {
      const response = await fetch('/forms.php', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        setSubmitted(true);
        trackLead('contact_form', { service: String(formData.get('service') || '') });
      }
    } catch (error) {
      console.error('Formspree error:', error);
    }
    setLoading(false);
  };

  const contacts = [
    { icon: '📍', title: 'Head Office', content: '1st Floor, Verostina House\nOpp. DSTV Office, Comm. 18\nOff Spintex Road, Accra' },
    { icon: '📞', title: 'Contact Numbers', content: null, links: ['tel:0244783099|024 478 3099', 'tel:0208812164|020 881 2164', 'tel:0203361155|020 336 1155'] },
    { icon: '✉️', title: 'Email Us', content: null, links: ['mailto:christie@smic360.com|christie@smic360.com', 'mailto:info@smic360.com|info@smic360.com'] },
    { icon: '🕐', title: 'Office Hours', content: 'Mon – Fri: 8:00 AM – 4:00 PM' },
  ];

  return (
    <>
      <style>{`
        .wf-label { font-family:'Geist',sans-serif; font-size:11px; font-weight:600; letter-spacing:1.6px; text-transform:uppercase; }
        .wf-btn { font-family:'IBM Plex Mono',sans-serif; font-size:13px; font-weight:600; letter-spacing:0.4px; }
        .wf-section { padding: 6rem 0; }
        @media (max-width:768px){ .wf-container{padding:0 1.25rem;} .wf-section{padding:4rem 0;} }
        .wf-hero { background:${WF.black}; color:${WF.cream}; padding:4rem 0 5rem; position:relative; overflow:hidden; }
        .wf-hero h1 { font-size:clamp(2rem,4vw,3rem); line-height:1.08; color:${WF.cream}; max-width:44rem; }
        .wf-hero p { color:rgba(226,220,207,0.72); font-size:1.0625rem; line-height:1.7; max-width:34rem; margin:1.25rem 0 0; }
        .wf-btn-primary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:${WF.cream}; color:${WF.black}; text-decoration:none; border:none; cursor:pointer; transition:transform .2s, box-shadow .2s; }
        .wf-btn-primary:hover { transform:translateY(-2px); box-shadow:0 10px 30px rgba(226,220,207,0.25); }
        .wf-btn-secondary { display:inline-flex; align-items:center; gap:8px; padding:14px 26px; border-radius:4px; background:transparent; color:${WF.cream}; text-decoration:none; border:1px solid rgba(226,220,207,0.3); cursor:pointer; transition:background .2s, border-color .2s; }
        .wf-btn-secondary:hover { background:rgba(226,220,207,0.08); border-color:${WF.cream}; }
        .wf-contact-grid { display:grid; grid-template-columns:1fr 1.2fr; gap:3rem; align-items:start; }
        @media (max-width:900px){ .wf-contact-grid{grid-template-columns:1fr;} }
        .wf-contact-item { display:flex; gap:1rem; padding:1.25rem 0; border-bottom:1px solid rgba(7,3,3,0.06); }
        .wf-contact-item:last-child { border-bottom:none; }
        .wf-contact-icon { width:44px; height:44px; flex-shrink:0; border-radius:8px; background:rgba(76,224,167,0.12); color:${WF.black}; display:flex; align-items:center; justify-content:center; font-size:1.25rem; }
        .wf-contact-item h4 { font-family:'Lora',serif; font-size:1.125rem; font-weight:600; margin-bottom:.4rem; color:${WF.black}; }
        .wf-contact-item p, .wf-contact-item a { color:#5a5a5a; line-height:1.7; font-size:0.95rem; display:block; text-decoration:none; }
        .wf-contact-item a { color:${WF.black}; font-weight:500; }
        .wf-form { background:${WF.white}; border:1px solid rgba(7,3,3,0.08); border-radius:8px; padding:2rem 2.25rem; }
        .wf-form h2 { font-family:'Lora',serif; font-size:1.625rem; font-weight:600; margin-bottom:.375rem; color:${WF.black}; }
        .wf-form p { color:#5a5a5a; font-size:0.875rem; margin-bottom:1.5rem; line-height:1.6; }
        .wf-form label { display:block; font-family:'Geist',sans-serif; font-size:10.5px; font-weight:600; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:.4rem; color:${WF.black}; }
        .wf-form input, .wf-form select, .wf-form textarea { width:100%; padding:0.75rem 1rem; height:48px; border:1px solid rgba(7,3,3,0.15); border-radius:6px; font-family:'Inter',sans-serif; font-size:0.9375rem; background:${WF.paper}; color:${WF.black}; }
        .wf-form textarea { height:120px; padding:0.75rem 1rem; }
        .wf-form input:focus, .wf-form select:focus, .wf-form textarea:focus { outline:none; border-color:${WF.green}; box-shadow:0 0 0 3px rgba(76,224,167,0.25); }
        .wf-form .row { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
        @media (max-width:600px){ .wf-form .row{grid-template-columns:1fr;} }
        .wf-form .group { margin-bottom:1.25rem; }
        .wf-cta { background:${WF.black}; color:${WF.cream}; padding:6rem 0; text-align:center; }
        .wf-cta h2 { font-size:clamp(2rem,4vw,3.25rem); color:${WF.cream}; margin-bottom:1rem; }
        .wf-cta p { color:rgba(226,220,207,0.65); max-width:36rem; margin:0 auto 2rem; line-height:1.7; }
      `}</style>

      <div className="wf-page">
        <ScrollReveal />
        <Navbar onBookClick={openBook} />
        <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

        {/* Hero */}
        <section className="wf-hero" style={{ backgroundImage: 'url(https://res.cloudinary.com/dwsl2ktt2/image/upload/f_auto,q_auto,w_1600/v1777872031/PROCURE_cmjr84.jpg)', backgroundSize: 'cover', backgroundPosition: 'center top', backgroundRepeat: 'no-repeat' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,3,3,0.72), rgba(7,3,3,0.88))', zIndex: 0 }} />
          <div className="wf-container" style={{ position: 'relative', zIndex: 1 }}>
            <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: '1rem' }}>
              Get In Touch
            </span>
            <h1>
              We&apos;d Love To <em style={{ fontStyle: 'italic', color: WF.cream }}>Hear From You</em>
            </h1>
            <p>Do you have a project in mind? We are just a call away and ready to help your business scale.</p>
          </div>
        </section>

        {/* Contact */}
        <section className="wf-section" style={{ background: WF.paper }}>
          <div className="wf-container">
            <div className="wf-contact-grid">
              {/* Info */}
              <div>
                {contacts.map((c, i) => (
                  <div key={i} className="wf-contact-item">
                    <div className="wf-contact-icon">{c.icon}</div>
                    <div>
                      <h4>{c.title}</h4>
                      {c.content && c.content.split('\n').map((line, j) => <p key={j}>{line}</p>)}
                      {c.links && c.links.map((l, j) => {
                        const [href, label] = l.split('|');
                        return <a key={j} href={href}>{label}</a>;
                      })}
                    </div>
                  </div>
                ))}
                <div style={{ display: 'flex', gap: '0.625rem', marginTop: '1.5rem' }}>
                  {['in', 'ig', 'tw', 'fb'].map((s) => (
                    <a
                      key={s}
                      href="#"
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        background: 'rgba(7,3,3,0.06)',
                        color: WF.black,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: "'Geist', sans-serif",
                        fontSize: 11,
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                        transition: 'background .2s, color .2s',
                      }}
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </div>

              {/* Form */}
              <div className="wf-form">
                {!submitted ? (
                  <>
                    <h2>Send Us a Message</h2>
                    <p>Fill in the form and our team will get back to you within 2 business hours.</p>
                    <form onSubmit={handleSubmit}>
                      <input type="hidden" name="_form" value="contact" />
                      <input type="hidden" name="_subject" value="Contact form enquiry — SMIC360 website" />
                      <input
                        type="text"
                        name="_gotcha"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
                      />
                      <div className="row">
                        <div className="group">
                          <label htmlFor="firstName">First Name</label>
                          <input id="firstName" type="text" name="firstName" placeholder="John" required />
                        </div>
                        <div className="group">
                          <label htmlFor="lastName">Last Name</label>
                          <input id="lastName" type="text" name="lastName" placeholder="Doe" required />
                        </div>
                      </div>
                      <div className="row">
                        <div className="group">
                          <label htmlFor="email">Email Address</label>
                          <input id="email" type="email" name="email" placeholder="john@example.com" required />
                        </div>
                        <div className="group">
                          <label htmlFor="phone">Phone Number</label>
                          <input id="phone" type="tel" name="phone" placeholder="e.g. 024 478 3099" pattern="[0-9\s+]{10,15}" title="Please enter a valid phone number" />
                        </div>
                      </div>
                      <div className="group">
                        <label htmlFor="service">Service Interested In</label>
                        <select id="service" name="service">
                          <option value="">Select a service...</option>
                          <option>Branding &amp; Corporate Identity</option>
                          <option>Digital Marketing</option>
                          <option>Media Buying</option>
                          <option>Real Estate</option>
                          <option>Procurement &amp; Supply Chain</option>
                          <option>Print Management</option>
                          <option>Web Development</option>
                          <option>Business Consulting</option>
                          <option>Other Enquiries</option>
                        </select>
                      </div>
                      <div className="group">
                        <label htmlFor="message">Your Message</label>
                        <textarea id="message" name="message" placeholder="Tell us about your project or need..." style={{ height: 120, resize: 'none' }} />
                      </div>
                      <button type="submit" className="wf-btn wf-btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }} disabled={loading}>
                        {loading ? 'Sending...' : 'Send Message →'}
                      </button>
                      <p style={{ fontSize: '12px', color: '#6b6b6b', lineHeight: 1.6, marginTop: '12px' }}>
                        We use these details only to respond to your enquiry. See our <Link href="/privacy" style={{ color: '#070303', textDecoration: 'underline' }}>Privacy Policy</Link>. Please do not send sensitive information.
                      </p>
                    </form>
                  </>
                ) : (
                  <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                    <div style={{ fontSize: '3rem', color: WF.green, marginBottom: '1rem' }}>✔</div>
                    <h3 style={{ fontSize: '1.75rem', marginBottom: '.75rem' }}>Message Sent!</h3>
                    <p style={{ color: '#5a5a5a', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                      Thank you for reaching out. Our team will get back to you within 2 business hours.
                    </p>
                    <button className="wf-btn wf-btn-secondary" style={{ color: WF.black, borderColor: 'rgba(7,3,3,0.3)' }} onClick={() => setSubmitted(false)}>
                      Send Another
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="wf-section" style={{ background: WF.sand, paddingTop: '4rem', paddingBottom: '6rem' }}>
          <div className="wf-container">
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <span className="wf-label" style={{ color: WF.green }}>Find Us</span>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: 'clamp(1.75rem,3vw,2.25rem)', fontWeight: 600, marginTop: '0.75rem', color: WF.black }}>
                Visit Our <em style={{ fontStyle: 'italic' }}>Office</em>
              </h2>
              <p style={{ color: '#5a5a5a', fontSize: '0.95rem', marginTop: '0.75rem', maxWidth: '36rem', margin: '0.75rem auto 0' }}>
                Come meet our team and explore how SMIC360 can support your business.
              </p>
            </div>
            <div style={{ borderRadius: 8, overflow: 'hidden', height: 400, border: '1px solid rgba(7,3,3,0.08)', boxShadow: '0 8px 24px rgba(7,3,3,0.06)', position: 'relative', background: WF.white }}>
              {showMap ? (
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d63528.36050131504!2d-0.076514!3d5.637253!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf8402e54ac0bd%3A0x37c47d7434f4203c!2sSMIC360%20LIMITED!5e0!3m2!1sen!2sus!4v1777199771968!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SMIC360 Location"
                />
              ) : (
                <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem', gap: '1rem' }}>
                  <p style={{ color: '#5a5a5a', fontSize: '0.95rem', maxWidth: '26rem', lineHeight: 1.6 }}>
                    The map is provided by Google. Load it only if you accept Google&apos;s data use.
                  </p>
                  <button type="button" onClick={() => setShowMap(true)} className="wf-btn wf-btn-primary" style={{ background: WF.black, color: WF.cream }}>
                    Load Google Map
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <ChatPanel />
        <Footer onBookClick={openBook} />
      </div>
    </>
  );
}
