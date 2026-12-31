'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { trackLead } from '@/lib/analytics';

interface FooterProps {
  onBookClick?: () => void;
}

const WF = { black: '#070303', dark: '#0e0b0a', cream: '#e2dccf', paper: '#fdfaf8', green: '#4ce0a7' };

export default function Footer({ onBookClick }: FooterProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/forms.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _form: 'newsletter_footer', email, _subject: 'Newsletter subscription (Footer)' }),
      });
      if (res.ok) {
        setDone(true);
        setEmail('');
        trackLead('footer_newsletter');
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <footer style={{ background: WF.black, color: WF.cream, fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        .wf-footer a { color: rgba(226,220,207,0.6); text-decoration: none; font-size: 0.9rem; transition: color .2s; }
        .wf-footer a:hover { color: ${WF.cream}; }
        .wf-footer h4 { font-family: 'Geist', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 1.6px; text-transform: uppercase; color: ${WF.green}; margin-bottom: 1rem; }
        .wf-footer ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
        .wf-footer .social-btn { width: 34px; height: 34px; border-radius: 4px; background: rgba(226,220,207,0.06); border: 1px solid rgba(226,220,207,0.12); color: ${WF.cream}; display: flex; align-items: center; justify-content: center; font-family: 'Geist', sans-serif; font-size: 11px; font-weight: 600; text-transform: uppercase; transition: background .2s, border-color .2s; }
        .wf-footer .social-btn:hover { background: ${WF.green}; color: ${WF.black}; border-color: ${WF.green}; }
        .wf-footer input { background: rgba(226,220,207,0.06); border: 1px solid rgba(226,220,207,0.15); color: ${WF.cream}; padding: 0.6rem 0.9rem; border-radius: 4px; font-family: 'Inter', sans-serif; font-size: 0.9rem; width: 100%; }
        .wf-footer input::placeholder { color: rgba(226,220,207,0.35); }
        .wf-footer input:focus { outline: none; box-shadow: 0 0 0 3px rgba(76,224,167,0.35); }
        .wf-footer .newsletter-form { display: flex; gap: 0.5rem; margin-top: 1rem; }
        .wf-footer .wf-btn { font-family: 'IBM Plex Mono', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 0.4px; padding: 0.6rem 1.1rem; border-radius: 4px; border: none; cursor: pointer; transition: transform .2s, box-shadow .2s; }
        .wf-footer .wf-btn-primary { background: ${WF.cream}; color: ${WF.black}; }
        .wf-footer .wf-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(226,220,207,0.2); }
        .wf-footer .wf-btn-secondary { background: transparent; color: ${WF.cream}; border: 1px solid rgba(226,220,207,0.3); }
        .wf-footer .wf-btn-secondary:hover { background: rgba(226,220,207,0.08); border-color: ${WF.cream}; }
        .wf-footer-divider { height: 1px; background: linear-gradient(90deg, transparent, rgba(76,224,167,0.25), transparent); margin: 0; border: none; }
        @media (max-width: 900px) { .wf-footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 600px) { .wf-footer-grid { grid-template-columns: 1fr !important; } .wf-footer-bottom { flex-direction: column !important; text-align: center !important; } .wf-footer-cta { flex-direction: column !important; align-items: flex-start !important; } }
        @media (max-width: 600px) { .wf-footer { padding: 0 !important; } }
      `}</style>

      <div className="wf-footer">
        {/* Pre-footer CTA */}
        <div style={{ background: WF.dark, padding: '3rem 0', borderBottom: '1px solid rgba(226,220,207,0.08)' }}>
          <div className="wf-footer-cta" style={{ maxWidth: '82rem', margin: '0 auto', padding: '0 2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div>
              <h3 style={{ fontFamily: "'Lora', serif", fontSize: '1.75rem', fontWeight: 600, color: WF.cream, marginBottom: '0.4rem' }}>
                Ready to grow your business?
              </h3>
              <p style={{ color: 'rgba(226,220,207,0.55)', fontSize: '0.95rem' }}>
                Partner with SMIC360 for marketing, real estate and procurement.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {onBookClick && (
                <button onClick={onBookClick} className="wf-btn wf-btn-primary">
                  Book a consultation
                </button>
              )}
              <Link href="/contact" className="wf-btn wf-btn-secondary">
                Get in touch
              </Link>
            </div>
          </div>
        </div>

        <hr className="wf-footer-divider" />

        {/* Main footer */}
        <div style={{ maxWidth: '82rem', margin: '0 auto', padding: '4rem 2.5rem 2rem' }}>
          <div className="wf-footer-grid" style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr 1.2fr', gap: '2.5rem' }}>
            {/* Brand col */}
            <div>
              <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                <Image
                  src="https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg"
                  alt="SMIC360"
                  width={40}
                  height={40}
                  style={{ height: 40, width: 'auto', borderRadius: 4 }}
                />
              </Link>
              <p style={{ marginTop: '1rem', color: 'rgba(226,220,207,0.6)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                Building Foundations. Branding Futures. Connecting Markets.
                <br /><br />
                Integrated business solutions across Marketing, Real Estate &amp; Procurement.
              </p>
              <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.25rem' }}>
                {[
                  { href: 'https://web.facebook.com/smic360limited', label: 'Facebook', icon: 'fb' },
                  { href: 'https://www.instagram.com/explore/locations/1015916517/smic360-limited/', label: 'Instagram', icon: 'ig' },
                  { href: 'https://wa.me/233203361155', label: 'WhatsApp', icon: 'wa' },
                ].map((s) => (
                  <a key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="social-btn">
                    {s.icon}
                  </a>
                ))}
              </div>
              <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <a href="tel:+233203361155" style={{ color: 'rgba(226,220,207,0.55)', fontSize: '0.85rem' }}>
                  📞 +233 20 336 1155 | +233 30 292 5478
                </a>
                <a href="mailto:christie@smic360.com" style={{ color: 'rgba(226,220,207,0.55)', fontSize: '0.85rem' }}>
                  ✉️ christie@smic360.com
                </a>
              </div>
            </div>

            {/* Pages */}
            <div>
              <h4>Other Pages</h4>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/sdgs">Our SDGs</Link></li>
                <li><Link href="/solutions">Solutions</Link></li>
                <li><Link href="/blog">Blog &amp; News</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
                <li><Link href="/portfolio">Portfolio</Link></li>
                <li><Link href="/faq">FAQ</Link></li>
              </ul>
            </div>

            {/* Quick links */}
            <div>
              <h4>Quick Links</h4>
              <ul>
                <li><Link href="/privacy">Privacy Policy</Link></li>
                <li><Link href="/cookies">Cookie Policy</Link></li>
                <li><Link href="/terms">Terms of Service</Link></li>
                <li><Link href="/faq">FAQ</Link></li>
                <li><Link href="/the-phoenix-enclave">The Phoenix Enclave</Link></li>
                <li><Link href="/christies-homestay">Christie&apos;s Homestay</Link></li>
                {onBookClick && (
                  <li>
                    <button onClick={onBookClick} style={{ background: 'none', border: 'none', color: 'rgba(226,220,207,0.6)', cursor: 'pointer', fontSize: '0.9rem', padding: 0, textAlign: 'left', transition: 'color .2s' }}>
                      Book Us
                    </button>
                  </li>
                )}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4>Our Services</h4>
              <ul>
                <li><Link href="/solutions">All Services</Link></li>
                <li><Link href="/solutions/marketing/branding-works">Branding Works</Link></li>
                <li><Link href="/solutions/marketing/corporate-branding">Corporate Branding</Link></li>
                <li><Link href="/solutions/marketing/digital-marketing">Digital Marketing</Link></li>
                <li><Link href="/solutions/marketing/media-buying">Media Buying</Link></li>
                <li><Link href="/solutions/marketing/print-management">Print Management</Link></li>
                <li><Link href="/solutions/marketing/website-development">Web Development</Link></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4>Newsletter</h4>
              <p style={{ color: 'rgba(226,220,207,0.6)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '0.5rem' }}>
                Stay ahead with SMIC360 insights, property launches, and business tips delivered to your inbox.
              </p>
              {!done ? (
                <form className="newsletter-form" onSubmit={handleNewsletter}>
                  <input type="email" name="email" aria-label="Email address for newsletter" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  <button type="submit" className="wf-btn wf-btn-primary" disabled={loading}>
                    {loading ? '…' : 'Join →'}
                  </button>
                </form>
              ) : (
                <p style={{ color: WF.green, fontSize: '0.9rem', marginTop: '0.75rem', fontWeight: 600 }}>✔ You&apos;re subscribed!</p>
              )}
              <p style={{ color: 'rgba(226,220,207,0.6)', fontSize: '0.75rem', lineHeight: 1.6, marginTop: '0.6rem' }}>
                By subscribing you agree to receive marketing emails. You can unsubscribe at any time. See our <Link href="/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</Link>.
              </p>
              <div style={{ marginTop: '1.25rem', fontSize: '0.8rem', color: 'rgba(226,220,207,0.4)', lineHeight: 1.7 }}>
                <div style={{ fontWeight: 600, color: 'rgba(226,220,207,0.6)', marginBottom: '0.25rem', fontSize: '0.7rem', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Office</div>
                1st Floor, Verostina House, Opp. DSTV Office,<br />
                Community 18, Off Spintex Road, Accra, Ghana
              </div>
            </div>
          </div>
        </div>

        <hr className="wf-footer-divider" />

        {/* Footer bottom */}
        <div className="wf-footer-bottom" style={{ maxWidth: '82rem', margin: '0 auto', padding: '1.5rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <span style={{ color: 'rgba(226,220,207,0.5)', fontSize: '0.85rem' }}>
            <a
              href="https://www.linkedin.com/in/augustine-nyaaba-580295108/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SMIC360 Limited on LinkedIn"
              style={{ color: WF.green, textDecoration: 'none' }}
              onMouseEnter={(e) => { e.currentTarget.style.textDecoration = 'underline'; }}
              onMouseLeave={(e) => { e.currentTarget.style.textDecoration = 'none'; }}
            >
              © 2027 SMIC360 Limited
            </a>
            <span style={{ color: 'rgba(226,220,207,0.2)', margin: '0 0.6rem' }}>|</span>
            All Rights Reserved
          </span>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <Link href="/privacy" style={{ color: 'rgba(226,220,207,0.5)', fontSize: '0.85rem' }}>Privacy</Link>
            <Link href="/cookies" style={{ color: 'rgba(226,220,207,0.5)', fontSize: '0.85rem' }}>Cookies</Link>
            <Link href="/terms" style={{ color: 'rgba(226,220,207,0.5)', fontSize: '0.85rem' }}>Terms</Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('smic:open-cookie-settings'))}
              style={{ background: 'none', border: 'none', padding: 0, color: 'rgba(226,220,207,0.5)', fontSize: '0.85rem', cursor: 'pointer', fontFamily: 'inherit' }}
            >
              Cookie Settings
            </button>
            <Link href="/faq" style={{ color: 'rgba(226,220,207,0.5)', fontSize: '0.85rem' }}>FAQ</Link>
            <Link href="/blog" style={{ color: 'rgba(226,220,207,0.5)', fontSize: '0.85rem' }}>Blog</Link>
            <Link href="/sitemap.xml" style={{ color: 'rgba(226,220,207,0.5)', fontSize: '0.85rem' }}>Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
