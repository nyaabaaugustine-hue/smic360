'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { clImg } from '@/components/ui/cloudinary';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '@/context/LanguageContext';
import NavDropdown from './NavDropdown';
import DarkModeToggle from './DarkModeToggle';

const WF = { black: '#070303', dark: '#0e0b0a', cream: '#e2dccf', green: '#4ce0a7' };

interface NavbarProps {
  onBookClick: () => void;
}

const solutionGroups = [
  {
    title: 'Advertising & Marketing',
    items: [
      { href: '/solutions/marketing/branding-works', label: 'Strategy & Advisory' },
      { href: '/solutions/marketing/corporate-branding', label: 'Branding & Creative' },
      { href: '/solutions/marketing/digital-marketing', label: 'Campaign Execution' },
      { href: '/solutions/marketing/media-buying', label: 'Media & Production' },
    ],
  },
  {
    title: 'Procurement & Supply',
    items: [
      { href: '/solutions/procurement', label: 'Procurement & Supply Solutions' },
    ],
  },
  {
    title: 'Real Estate',
    items: [
      { href: '/the-phoenix-enclave', label: 'Phoenix Enclave', sub: 'Flagship Project' },
      { href: '/christies-homestay', label: "Christie's Homestay", sub: 'Lashibi Community 20' },
      { href: '/solutions/real-estate/oleagas-nest', label: "Oleaga's Nest", sub: 'Tseado' },
    ],
  },
];

const aboutItems = [
  { href: '/about', label: 'Our Story' },
  { href: '/about', label: 'Our Team' },
  { href: '/sdgs', label: 'Our SDGs' },
];

export default function Navbar({ onBookClick }: NavbarProps) {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(true);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const readTheme = () => setIsDark(document.documentElement.getAttribute('data-theme') !== 'light');
    readTheme();
    const obs = new MutationObserver(readTheme);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      setOpenDropdown(null);
      setMobileSection(null);
      document.documentElement.classList.add('mobile-menu-open');
    } else {
      document.documentElement.classList.remove('mobile-menu-open');
    }
    return () => {
      document.documentElement.classList.remove('mobile-menu-open');
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const menu = document.getElementById('fs-menu');
    if (!menu) return;
    const focusables = () => Array.from(menu.querySelectorAll<HTMLElement>('a, button, [tabindex]:not([tabindex="-1"])'));
    const items = focusables();
    items[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMobileOpen(false); return; }
      if (e.key !== 'Tab') return;
      const list = focusables();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  useEffect(() => {
    if (!openDropdown) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-dropdown-root]')) {
        setOpenDropdown(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [openDropdown]);

  const navLinkStyle: React.CSSProperties = {
    fontFamily: "'Geist', sans-serif",
    fontSize: '13px',
    fontWeight: 600,
    letterSpacing: '0.4px',
    color: isDark ? WF.cream : WF.black,
    padding: '8px 12px',
    borderRadius: 4,
    textTransform: 'uppercase',
    transition: 'color 0.3s, background 0.2s',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
  };

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .nav-links-wf { display: none !important; }
          .wf-hamburger { display: flex !important; }
          .wf-nav-wrap { padding: 0 !important; }
          .wf-nav-pill { border-radius: 0 !important; border-left: none !important; border-right: none !important; box-shadow: 0 4px 16px rgba(0,0,0,0.2) !important; margin: 0 !important; padding: 0 1rem !important; max-width: 100% !important; }
          .wf-desktop-only { display: none !important; }
        }
      
        .fs{--fs-bg:#0e0b0a;--fs-ink:#e2dccf;--fs-hover:#4ce0a7;--fs-muted:rgba(226,220,207,0.55);--fs-focus:#4ce0a7;--fs-origin:calc(100% - 34px) 44px;position:relative}
        .fs a{color:inherit;text-decoration:none}
        .fs ul{margin:0;padding:0;list-style:none}
        .fs-overlay{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;justify-content:flex-start;overflow-y:auto;overflow-x:hidden;padding:84px 24px 32px;
          background:var(--fs-bg);color:#fff;visibility:hidden;clip-path:circle(0% at var(--fs-origin));
          transition:clip-path .55s cubic-bezier(.65,0,.35,1),visibility 0s linear .55s}
        .fs.open .fs-overlay{visibility:visible;clip-path:circle(150% at var(--fs-origin));transition-delay:0s}
        .fs-links{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:2px;max-width:520px;width:100%;margin:0 auto}
        .fs-links > li > a,.fs-links > li > button{display:flex;align-items:center;justify-content:space-between;width:100%;background:none;border:none;border-bottom:1px solid rgba(226,220,207,0.1);padding:11px 0;text-align:left;cursor:pointer;
          font-family:inherit;font-size:clamp(1.35rem,5.5vw,1.9rem);font-weight:800;letter-spacing:-.02em;line-height:1.15;color:inherit;text-decoration:none;
          opacity:0;transform:translateY(14px);transition:opacity .35s ease calc(var(--i,0)*.045s + .12s),transform .35s ease calc(var(--i,0)*.045s + .12s),color .15s}
        .fs.open .fs-links > li > a,.fs.open .fs-links > li > button{opacity:1;transform:none}
        .fs-links > li > a:hover,.fs-links > li > button:hover{color:var(--fs-hover)}
        .fs-toggle .fs-caret{font-size:.8rem;opacity:.55;transition:transform .25s ease}
        .fs-toggle.active .fs-caret{transform:rotate(180deg);color:var(--fs-hover);opacity:1}
        .fs-panel{padding:8px 0 12px 14px;border-left:2px solid rgba(76,224,167,0.4);margin:2px 0 6px;display:flex;flex-direction:column;gap:2px;animation:fsPanelIn .25s ease both}
        @keyframes fsPanelIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
        .fs-panel-group{font-size:10px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:rgba(226,220,207,0.45);padding:10px 0 4px}
        .fs-panel-group:first-child{padding-top:2px}
        .fs-links > li.fs-panel > a{display:block;font-size:.95rem;font-weight:500;line-height:1.35;letter-spacing:0;color:rgba(226,220,207,0.82);padding:7px 0;border-bottom:none;opacity:1;transform:none;text-decoration:none}
        .fs-links > li.fs-panel > a:hover{color:var(--fs-hover)}
        .fs-links > li.fs-panel > a span{font-size:.75rem;opacity:.5;margin-left:6px}
        .fs .fs-meta{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;margin:24px auto 0;padding-top:16px;border-top:1px solid rgba(226,220,207,0.1);max-width:520px;width:100%;font-size:.78rem;font-weight:600;color:var(--fs-muted);
          opacity:0;transition:opacity .35s ease .4s}
        .fs.open .fs-meta{opacity:1}
        .fs-meta a:hover{color:#fff}
        @media (prefers-reduced-motion:reduce){
          .fs-overlay{transition-duration:.01s;transition-delay:0s}
          .fs-links > li > a,.fs-links > li > button,.fs-meta{transition-duration:.01s;transition-delay:0s}}

        .fs.open .fs-overlay { z-index: 150 !important; }
`}</style>

      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200, padding: '12px 24px 0' }} className="wf-nav-wrap">
        <nav
          id="navbar"
          className="wf-nav-pill"
          style={{
            maxWidth: '82rem',
            margin: '0 auto',
            background: isDark ? 'rgba(7,3,3,0.88)' : 'rgba(253,250,248,0.9)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.45), 0 1px 0 rgba(226,220,207,0.06) inset' : '0 8px 32px rgba(7,3,3,0.12), 0 1px 0 rgba(255,255,255,0.6) inset',
            border: isDark ? '1px solid rgba(226,220,207,0.1)' : '1px solid rgba(7,3,3,0.08)',
            borderRadius: 16,
            transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
            padding: '0 1.5rem',
          }}
        >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            height: 60,
            gap: '0.5rem',
          }}
        >
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginRight: 'auto', textDecoration: 'none' }}>
            <Image
              src={clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg', 96)}
              alt="SMIC360 Limited"
              width={40}
              height={40}
              style={{ height: 40, width: 'auto', borderRadius: 4, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.25))' }}
            />
          </Link>

          <ul style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', listStyle: 'none', margin: 0, padding: 0 }} className="nav-links-wf">
            <li><Link href="/" style={navLinkStyle}>{t('home')}</Link></li>

            {/* Solutions dropdown */}
            <NavDropdown label={t('solutions')} isOpen={openDropdown === 'solutions'} onOpen={() => setOpenDropdown('solutions')} onClose={() => setOpenDropdown(null)} navLinkStyle={navLinkStyle}>
              <div style={{ background: isDark ? 'rgba(14,11,10,0.98)' : 'rgba(253,250,248,0.98)', backdropFilter: 'blur(20px)', border: isDark ? '1px solid rgba(226,220,207,0.12)' : '1px solid rgba(7,3,3,0.08)', borderRadius: 12, padding: '12px 8px', boxShadow: isDark ? '0 16px 40px rgba(0,0,0,0.5)' : '0 16px 40px rgba(7,3,3,0.12)' }}>
                {solutionGroups.map((g, gi) => (
                  <div key={g.title} style={{ padding: '6px 8px', marginBottom: gi < solutionGroups.length - 1 ? 4 : 0 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase', color: isDark ? 'rgba(226,220,207,0.45)' : 'rgba(7,3,3,0.45)', padding: '4px 8px 6px' }}>{g.title}</div>
                    {g.items.map((it) => (
                      <Link key={it.href + it.label} href={it.href} role="menuitem" onClick={() => setOpenDropdown(null)} style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, padding: '8px 10px', borderRadius: 8, textDecoration: 'none', color: isDark ? WF.cream : WF.black, fontSize: 13, fontWeight: 500, transition: 'background 0.15s, color 0.15s' }} onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = isDark ? 'rgba(76,224,167,0.12)' : 'rgba(76,224,167,0.1)'; (e.currentTarget as HTMLAnchorElement).style.color = WF.green; }} onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; (e.currentTarget as HTMLAnchorElement).style.color = isDark ? WF.cream : WF.black; }}>
                        <span>{it.label}</span>
                        {'sub' in it && it.sub && <span style={{ fontSize: 10, opacity: 0.5, fontWeight: 400 }}>{it.sub}</span>}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </NavDropdown>

            <NavDropdown label={t('about')} isOpen={openDropdown === 'about'} onOpen={() => setOpenDropdown('about')} onClose={() => setOpenDropdown(null)} navLinkStyle={navLinkStyle}>
              <div style={{ background: isDark ? 'rgba(14,11,10,0.98)' : 'rgba(253,250,248,0.98)', backdropFilter: 'blur(20px)', border: isDark ? '1px solid rgba(226,220,207,0.12)' : '1px solid rgba(7,3,3,0.08)', borderRadius: 12, padding: '8px', boxShadow: isDark ? '0 16px 40px rgba(0,0,0,0.5)' : '0 16px 40px rgba(7,3,3,0.12)' }}>
                {aboutItems.map((it) => (
                  <Link key={it.label} href={it.href} role="menuitem" onClick={() => setOpenDropdown(null)} style={{ display: 'block', padding: '8px 12px', borderRadius: 8, textDecoration: 'none', color: isDark ? WF.cream : WF.black, fontSize: 13, fontWeight: 500, transition: 'background 0.15s, color 0.15s' }} onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = isDark ? 'rgba(76,224,167,0.12)' : 'rgba(76,224,167,0.1)'; (e.currentTarget as HTMLAnchorElement).style.color = WF.green; }} onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; (e.currentTarget as HTMLAnchorElement).style.color = isDark ? WF.cream : WF.black; }}>
                    {it.label}
                  </Link>
                ))}
              </div>
            </NavDropdown>

            <li><Link href="/portfolio" style={navLinkStyle}>{t('portfolio')}</Link></li>
            <li><Link href="/blog" style={navLinkStyle}>{t('blog')}</Link></li>
            <li><Link href="/contact" style={navLinkStyle}>{t('contact')}</Link></li>
          </ul>

          <Link
            href="/business-login"
            className="wf-desktop-only"
            style={{
              fontFamily: "'Geist', sans-serif",
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              color: isDark ? WF.cream : WF.black,
              padding: '8px 12px',
              textDecoration: 'none',
              opacity: 0.7,
              transition: 'opacity 0.2s',
            }}
          >
            {t('clientLogin')}
          </Link>

          <button
            onClick={onBookClick}
            className="wf-desktop-only"
            style={{
              fontFamily: "'IBM Plex Mono', sans-serif",
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.4px',
              padding: '10px 18px',
              borderRadius: 4,
              border: 'none',
              cursor: 'pointer',
              background: WF.green,
              color: WF.black,
              transition: 'transform 0.2s, box-shadow 0.2s',
              marginLeft: '0.75rem',
            }}
          >
            Book a call
          </button>

          <div className="wf-desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: '0.75rem' }}>
            <LanguageSwitcher />
            <DarkModeToggle />
          </div>

          <button
            type="button"
            onClick={() => { setMobileOpen((v) => !v); setOpenDropdown(null); }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="wf-hamburger"
            style={{
              display: 'none',
              flexDirection: 'column',
              gap: 5,
              cursor: 'pointer',
              padding: 8,
              background: 'none',
              border: 'none',
            }}
          >
            <span style={{ width: 22, height: 2, background: isDark ? WF.cream : WF.black, borderRadius: 2 }} />
            <span style={{ width: 22, height: 2, background: isDark ? WF.cream : WF.black, borderRadius: 2 }} />
            <span style={{ width: 22, height: 2, background: isDark ? WF.cream : WF.black, borderRadius: 2 }} />
          </button>
        </div>
        </nav>
      </div>

      <div style={{ height: 72 }} aria-hidden="true" />

      {/* Mobile overlay - fullscreen clip-path wipe (uicookies style) */}
      <div className={'fs' + (mobileOpen ? ' open' : '')}>
        <nav className="fs-overlay" id="fs-menu" aria-label="Main">
          <ul className="fs-links">
            <li>
              <Link href="/" style={{ ['--i']: 0 } as React.CSSProperties} onClick={() => setMobileOpen(false)}>
                {t('home')}
              </Link>
            </li>
            <li>
              <button
                type="button"
                className={'fs-toggle' + (mobileSection === 'solutions' ? ' active' : '')}
                aria-expanded={mobileSection === 'solutions'}
                style={{ ['--i']: 1 } as React.CSSProperties}
                onClick={() => setMobileSection((s) => (s === 'solutions' ? null : 'solutions'))}
              >
                <span>{t('solutions')}</span>
                <span className="fs-caret" aria-hidden="true">▾</span>
              </button>
            </li>
            {mobileSection === 'solutions' && (
              <li className="fs-panel">
                {solutionGroups.map((g) => (
                  <React.Fragment key={g.title}>
                    <div className="fs-panel-group">{g.title}</div>
                    {g.items.map((it) => (
                      <Link key={it.href + it.label} href={it.href} onClick={() => setMobileOpen(false)}>
                        {it.label}
                        {'sub' in it && it.sub ? <span>— {it.sub}</span> : null}
                      </Link>
                    ))}
                  </React.Fragment>
                ))}
              </li>
            )}
            <li>
              <button
                type="button"
                className={'fs-toggle' + (mobileSection === 'about' ? ' active' : '')}
                aria-expanded={mobileSection === 'about'}
                style={{ ['--i']: 2 } as React.CSSProperties}
                onClick={() => setMobileSection((s) => (s === 'about' ? null : 'about'))}
              >
                <span>{t('about')}</span>
                <span className="fs-caret" aria-hidden="true">▾</span>
              </button>
            </li>
            {mobileSection === 'about' && (
              <li className="fs-panel">
                {aboutItems.map((it) => (
                  <Link key={it.label} href={it.href} onClick={() => setMobileOpen(false)}>
                    {it.label}
                  </Link>
                ))}
              </li>
            )}
            {[
              { href: '/portfolio', label: t('portfolio'), i: 3 },
              { href: '/blog', label: t('blog'), i: 4 },
              { href: '/contact', label: t('contact'), i: 5 },
              { href: '/business-login', label: t('clientLogin'), i: 6 },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} style={{ ['--i']: l.i } as React.CSSProperties} onClick={() => setMobileOpen(false)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="fs-meta">
            <li><a href="tel:+233244783099">024 478 3099</a></li>
            <li><a href="mailto:info@smic360.com">info@smic360.com</a></li>
            <li><a href="https://wa.me/233244783099?text=Hi%20SMIC360%2C%20I%20would%20like%20to%20enquire.">WhatsApp</a></li>
            <li><button onClick={() => { onBookClick(); setMobileOpen(false); }} style={{ background: 'none', border: 'none', color: 'inherit', font: 'inherit', cursor: 'pointer', padding: 0 }}>Book a call</button></li>
          </ul>
        </nav>
      </div>
    </>
  );
}
