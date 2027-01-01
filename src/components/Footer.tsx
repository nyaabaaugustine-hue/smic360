'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { trackLead } from '@/lib/analytics';
import { submitForm } from '@/lib/forms';
import { clImg } from '@/components/ui/cloudinary';

interface FooterProps {
  onBookClick?: () => void;
}

const WF = { black: '#070303', dark: '#0e0b0a', cream: '#e2dccf', paper: '#fdfaf8', green: '#4ce0a7' };

export default function Footer({ onBookClick }: FooterProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await submitForm('newsletter_footer', { email });
    if (result.ok) {
      setDone(true);
      setEmail('');
      trackLead('footer_newsletter');
    } else {
      setError('Could not subscribe. Please try again.');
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
        .wf-footer .social-btn { position: relative; width: 40px; height: 40px; border-radius: 12px; background: linear-gradient(180deg, rgba(226,220,207,0.10), rgba(226,220,207,0.04)); border: 1px solid rgba(226,220,207,0.14); color: rgba(226,220,207,0.82); display: flex; align-items: center; justify-content: center; box-shadow: inset 0 1px 0 rgba(226,220,207,0.12), 0 2px 6px rgba(0,0,0,0.25); transition: transform .25s cubic-bezier(0.22,1,0.36,1), background .25s, color .25s, border-color .25s, box-shadow .25s; }
        .wf-footer .social-btn svg { width: 18px; height: 18px; fill: currentColor; display: block; }
        .wf-footer .social-btn:hover { background: ${WF.green}; color: ${WF.black}; border-color: ${WF.green}; transform: translateY(-3px); box-shadow: 0 10px 22px rgba(76,224,167,0.28), inset 0 1px 0 rgba(255,255,255,0.4); }
        .wf-footer .social-btn:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { .wf-footer .social-btn { transition: none; } .wf-footer .social-btn:hover { transform: none; } }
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
                  src={clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg', 96)}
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
              <div style={{ display: 'flex', gap: '0.65rem', marginTop: '1.25rem' }}>
                {[
                  {
                    href: 'https://web.facebook.com/smic360limited',
                    label: 'Facebook',
                    svg: (
                      <svg viewBox="0 0 320 512" aria-hidden="true" focusable="false"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" /></svg>
                    ),
                  },
                  {
                    href: 'https://www.instagram.com/explore/locations/1015916517/smic360-limited/',
                    label: 'Instagram',
                    svg: (
                      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                    ),
                  },
                  {
                    href: 'https://www.linkedin.com/in/augustine-nyaaba-580295108/',
                    label: 'LinkedIn',
                    svg: (
                      <svg viewBox="0 0 448 512" aria-hidden="true" focusable="false"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" /></svg>
                    ),
                  },
                  {
                    href: 'https://wa.me/233244783099',
                    label: 'WhatsApp',
                    svg: (
                      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                    ),
                  },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label} className="social-btn">
                    {s.svg}
                  </a>
                ))}
              </div>
              <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <a href="tel:+233244783099" style={{ color: 'rgba(226,220,207,0.55)', fontSize: '0.85rem' }}>
                  📞 024 478 3099 | +233 30 292 5478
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
              ) : null}
              {error && (
                <p role="alert" style={{ color: '#ff9b8f', fontSize: '0.8rem', marginTop: '0.5rem' }}>{error}</p>
              )}
              {done && (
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
