'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

type AuthMode = 'login' | 'register' | 'forgot';

const WF = {
  black: '#070303',
  dark: '#0e0b0a',
  cream: '#e2dccf',
  paper: '#fdfaf8',
  sand: '#eae5e1',
  white: '#ffffff',
  green: '#4ce0a7',
};

const iconProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const IconLock = () => (
  <svg {...iconProps}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);
const IconArrow = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const IconCheck = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const IconMail = () => (
  <svg {...iconProps}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const IconPhone = () => (
  <svg {...iconProps}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

export default function BusinessLoginPage() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [regName, setRegName] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regService, setRegService] = useState('');

  const [forgotEmail, setForgotEmail] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setError(
      'This portal is being configured. Contact info@smic360.com or call 024 478 3099 for access.'
    );
  };

  const isBot = (form: HTMLFormElement) =>
    String((form.elements.namedItem('_gotcha') as HTMLInputElement | null)?.value || '').trim() !== '';

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isBot(e.currentTarget)) {
      setDone(true);
      return;
    }
    setLoading(true);
    setError('');
    const fd = new FormData();
    fd.append('name', regName);
    fd.append('company', regCompany);
    fd.append('email', regEmail);
    fd.append('phone', regPhone);
    fd.append('service', regService);
    fd.append('_form', 'business_register');
    fd.append('_subject', 'New Business Portal Registration Request');
    try {
      const res = await fetch('/forms.php', {
        method: 'POST',
        body: fd,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) setDone(true);
      else setError('Registration failed. Please try again or contact us directly.');
    } catch {
      setError('Connection error. Please try again.');
    }
    setLoading(false);
  };

  const handleForgot = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isBot(e.currentTarget)) {
      setDone(true);
      return;
    }
    setLoading(true);
    setError('');
    const fd = new FormData();
    fd.append('email', forgotEmail);
    fd.append('_form', 'business_forgot');
    fd.append('_subject', 'Business Portal Password Reset Request');
    try {
      const res = await fetch('/forms.php', {
        method: 'POST',
        body: fd,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) setDone(true);
      else setError('Failed to send reset request. Please contact info@smic360.com.');
    } catch {
      setError('Connection error. Please try again.');
    }
    setLoading(false);
  };

  const switchMode = (m: AuthMode) => {
    setMode(m);
    setError('');
    setDone(false);
    setShowPassword(false);
  };

  const cardTitle =
    mode === 'login' ? 'Business Portal' : mode === 'register' ? 'Request Access' : 'Reset Password';
  const cardSub =
    mode === 'login'
      ? 'By invitation — sign in to your SMIC360 client dashboard'
      : mode === 'register'
        ? 'Apply for access to the client portal'
        : 'Tell us your registered email and our team will help you get back in';

  return (
    <>
      <style>{`
        .blp {
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          background: ${WF.black};
          color: ${WF.cream};
          position: relative;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
        }
        .blp::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(226,220,207,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(226,220,207,0.04) 1px, transparent 1px);
          background-size: 56px 56px;
          pointer-events: none;
        }
        .blp::after {
          content: "";
          position: absolute;
          width: 620px;
          height: 620px;
          right: -220px;
          top: -240px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(76,224,167,0.16), transparent 70%);
          pointer-events: none;
        }

        /* Header */
        .blp-bar {
          flex-shrink: 0;
          padding: 18px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          border-bottom: 1px solid rgba(226,220,207,0.1);
          position: relative;
          z-index: 2;
        }
        .blp-logo {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: 'Lora', serif;
          font-size: 18px;
          font-weight: 600;
          color: ${WF.cream};
          text-decoration: none;
        }
        .blp-logo img { height: 36px; width: 36px; border-radius: 8px; object-fit: cover; }
        .blp-back {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.4px;
          color: rgba(226,220,207,0.62);
          text-decoration: none;
          transition: color 0.2s;
        }
        .blp-back:hover { color: ${WF.green}; }
        .blp-back:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 4px; border-radius: 4px; }

        /* Main */
        .blp-main {
          flex: 1;
          position: relative;
          z-index: 2;
          padding: 4rem 1.5rem;
          display: flex;
          align-items: center;
        }
        .blp-wrap {
          max-width: 1120px;
          width: 100%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 460px);
          grid-template-areas: "top card" "more card";
          column-gap: 4.5rem;
          row-gap: 0;
          align-items: center;
        }
        @media (max-width: 960px) {
          .blp-wrap {
            grid-template-columns: 1fr;
            grid-template-areas: "top" "card" "more";
            row-gap: 2.25rem;
          }
          .blp-main { padding: 2.75rem 1.25rem 3.25rem; align-items: start; }
        }

        /* Intro */
        .blp-top { grid-area: top; align-self: end; }
        .blp-more { grid-area: more; align-self: start; }
        .blp-label {
          font-family: 'Geist', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: ${WF.green};
          display: block;
          margin-bottom: 1.1rem;
        }
        .blp-top h1 {
          font-family: 'Lora', serif;
          font-size: clamp(2.1rem, 4.2vw, 3.4rem);
          font-weight: 600;
          line-height: 1.08;
          letter-spacing: -0.01em;
          color: ${WF.cream};
          margin: 0 0 1.25rem;
        }
        .blp-top h1 em { font-style: italic; color: ${WF.green}; }
        .blp-top > p {
          color: rgba(226,220,207,0.72);
          font-size: 1.05rem;
          line-height: 1.75;
          max-width: 32rem;
          margin: 0 0 2.25rem;
        }
        @media (max-width: 960px) {
          .blp-top > p { margin-bottom: 0; }
        }
        .blp-steps {
          list-style: none;
          padding: 0;
          margin: 0 0 2.25rem;
          display: grid;
          gap: 0.9rem;
        }
        .blp-steps li {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
          padding-top: 0.9rem;
          border-top: 1px solid rgba(226,220,207,0.12);
        }
        .blp-step-num {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.6px;
          color: ${WF.green};
          padding-top: 3px;
          flex-shrink: 0;
        }
        .blp-step-title {
          display: block;
          color: ${WF.cream};
          font-size: 0.95rem;
          font-weight: 600;
          margin-bottom: 2px;
        }
        .blp-step-desc {
          display: block;
          color: rgba(226,220,207,0.6);
          font-size: 0.875rem;
          line-height: 1.6;
        }
        .blp-help {
          display: grid;
          gap: 0.5rem;
          font-size: 0.9rem;
        }
        .blp-help span,
        .blp-help a {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          color: rgba(226,220,207,0.72);
          text-decoration: none;
        }
        .blp-help a { transition: color 0.2s; }
        .blp-help a:hover { color: ${WF.green}; }
        .blp-help svg { color: ${WF.green}; flex-shrink: 0; }

        /* Card */
        .blp-card {
          grid-area: card;
          align-self: center;
          background: ${WF.white};
          color: ${WF.black};
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 30px 80px rgba(0,0,0,0.45);
          border-top: 4px solid ${WF.green};
        }
        .blp-ch {
          padding: 1.75rem 2rem 1.4rem;
          border-bottom: 1px solid rgba(7,3,3,0.07);
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }
        .blp-ch-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: ${WF.black};
          color: ${WF.green};
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .blp-ch-title {
          font-family: 'Lora', serif;
          font-size: 1.55rem;
          font-weight: 600;
          line-height: 1.15;
          color: ${WF.black};
        }
        .blp-ch-sub {
          color: #5a5a5a;
          font-size: 0.85rem;
          line-height: 1.55;
          margin-top: 0.3rem;
        }
        .blp-cb { padding: 1.5rem 2rem 1.85rem; }
        @media (max-width: 480px) {
          .blp-bar { padding: 14px 18px; }
          .blp-ch { padding: 1.4rem 1.35rem 1.15rem; }
          .blp-cb { padding: 1.25rem 1.35rem 1.5rem; }
          .blp-ch-title { font-size: 1.35rem; }
        }

        /* Tabs */
        .blp-tabs {
          display: flex;
          gap: 4px;
          background: ${WF.paper};
          border: 1px solid rgba(7,3,3,0.09);
          border-radius: 10px;
          padding: 4px;
          margin-bottom: 1.25rem;
        }
        .blp-tab {
          flex: 1;
          padding: 9px 10px;
          border-radius: 7px;
          border: none;
          font-family: 'Geist', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.4px;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, box-shadow 0.2s;
          color: rgba(7,3,3,0.55);
          background: transparent;
        }
        .blp-tab:hover { color: ${WF.black}; }
        .blp-tab.active {
          background: ${WF.white};
          color: ${WF.black};
          box-shadow: 0 2px 8px rgba(7,3,3,0.1);
        }
        .blp-tab:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 2px; }

        .blp-note {
          background: rgba(76,224,167,0.1);
          border: 1px solid rgba(11,107,76,0.25);
          color: #1c3a30;
          font-size: 0.82rem;
          line-height: 1.6;
          border-radius: 9px;
          padding: 10px 13px;
          margin-bottom: 1.15rem;
        }
        .blp-note strong { color: ${WF.black}; }

        /* Fields */
        .blp-fg { display: flex; flex-direction: column; gap: 6px; margin-bottom: 0.95rem; }
        .blp-fg label {
          font-family: 'Geist', sans-serif;
          font-size: 10.5px;
          font-weight: 700;
          color: ${WF.black};
          letter-spacing: 0.8px;
          text-transform: uppercase;
        }
        .blp-fg input,
        .blp-fg select {
          padding: 11px 13px;
          border-radius: 9px;
          border: 1px solid rgba(7,3,3,0.16);
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          background: ${WF.paper};
          color: ${WF.black};
          width: 100%;
          height: 46px;
          box-sizing: border-box;
        }
        .blp-fg input::placeholder { color: rgba(7,3,3,0.36); }
        .blp-fg input:focus,
        .blp-fg select:focus {
          border-color: ${WF.green};
          background: ${WF.white};
          box-shadow: 0 0 0 4px rgba(76,224,167,0.2);
        }
        .blp-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 480px) { .blp-row { grid-template-columns: 1fr; gap: 0; } }
        .blp-hp {
          position: absolute;
          left: -9999px;
          width: 1px;
          height: 1px;
          opacity: 0;
        }

        .blp-pw { position: relative; }
        .blp-pw input { padding-right: 62px; }
        .blp-eye {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: ${WF.black};
          font-family: 'Geist', sans-serif;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          padding: 6px 6px;
          border-radius: 6px;
        }
        .blp-eye:hover { color: #0b6b4c; }
        .blp-eye:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 2px; }

        .blp-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 1.1rem;
          flex-wrap: wrap;
        }
        .blp-remember {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 12.5px;
          color: #5a5a5a;
          cursor: pointer;
        }
        .blp-remember input { width: 15px; height: 15px; margin: 0; accent-color: #0b6b4c; }
        .blp-link-btn {
          background: none;
          border: none;
          color: #0b6b4c;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          cursor: pointer;
          font-size: 12.5px;
          padding: 2px;
          text-decoration: underline;
          text-underline-offset: 2px;
        }
        .blp-link-btn:hover { color: ${WF.black}; }
        .blp-link-btn:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 2px; border-radius: 4px; }

        /* Buttons */
        .blp-btn {
          width: 100%;
          padding: 14px;
          border-radius: 9px;
          background: ${WF.black};
          color: ${WF.cream};
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.4px;
          border: none;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .blp-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(7,3,3,0.22); background: ${WF.dark}; }
        .blp-btn:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 3px; }
        .blp-btn:disabled { opacity: 0.7; cursor: not-allowed; transform: none; box-shadow: none; }
        .blp-btn-outline {
          background: transparent;
          color: ${WF.black};
          border: 1px solid rgba(7,3,3,0.22);
        }
        .blp-btn-outline:hover { background: rgba(7,3,3,0.04); border-color: ${WF.black}; box-shadow: none; transform: none; }
        .blp-spin {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(226,220,207,0.35);
          border-top-color: ${WF.cream};
          border-radius: 50%;
          animation: blp-spin 0.7s linear infinite;
        }
        @keyframes blp-spin { to { transform: rotate(360deg); } }

        .blp-divider {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 1.1rem 0 0.85rem;
          color: rgba(7,3,3,0.45);
          font-family: 'Geist', sans-serif;
          font-size: 10.5px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
        }
        .blp-divider::before,
        .blp-divider::after { content: ''; flex: 1; height: 1px; background: rgba(7,3,3,0.1); }
        .blp-alt {
          text-align: center;
          font-size: 13px;
          color: #5a5a5a;
          margin: 0;
        }
        .blp-consent {
          margin: 0.9rem 0 0;
          font-size: 11.5px;
          line-height: 1.6;
          color: #6b6b6b;
        }
        .blp-consent a { color: ${WF.black}; text-decoration: underline; }

        /* Error / success */
        .blp-err {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          border-radius: 9px;
          padding: 10px 13px;
          font-size: 12.5px;
          margin-bottom: 1rem;
          line-height: 1.55;
        }
        .blp-ok { text-align: center; padding: 0.75rem 0 0.25rem; }
        .blp-ok-icon {
          width: 56px;
          height: 56px;
          margin: 0 auto 1rem;
          border-radius: 50%;
          background: rgba(76,224,167,0.18);
          color: #0b6b4c;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .blp-ok strong {
          display: block;
          font-family: 'Lora', serif;
          font-size: 1.4rem;
          font-weight: 600;
          color: ${WF.black};
          margin-bottom: 0.4rem;
        }
        .blp-ok p {
          color: #5a5a5a;
          font-size: 0.9rem;
          line-height: 1.65;
          margin: 0 auto 1.35rem;
          max-width: 22rem;
        }
        .blp-ok p a { color: #0b6b4c; font-weight: 600; }

        /* Footer */
        .blp-foot {
          flex-shrink: 0;
          padding: 16px 32px;
          text-align: center;
          font-size: 12px;
          line-height: 1.7;
          color: rgba(226,220,207,0.5);
          border-top: 1px solid rgba(226,220,207,0.1);
          position: relative;
          z-index: 2;
        }
        .blp-foot a {
          color: rgba(226,220,207,0.66);
          text-decoration: none;
          transition: color 0.2s;
        }
        .blp-foot a:hover { color: ${WF.green}; text-decoration: underline; }
        .blp-foot a:focus-visible { outline: 2px solid ${WF.green}; outline-offset: 3px; border-radius: 3px; }

        @media (prefers-reduced-motion: reduce) {
          .blp-btn, .blp-eye, .blp-logo, .blp-back, .blp-foot a { transition: none; }
          .blp-btn:hover { transform: none; }
          .blp-spin { animation-duration: 2s; }
        }
      `}</style>

      <div className="blp">
        <header className="blp-bar">
          <Link href="/" className="blp-logo" aria-label="SMIC360 home">
            <Image
              src="https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg"
              alt=""
              width={180}
              height={180}
              priority
            />
            <span>SMIC360</span>
          </Link>
          <Link href="/" className="blp-back">
            ← Back to website
          </Link>
        </header>

        <main className="blp-main">
          <div className="blp-wrap">
            {/* Intro */}
            <div className="blp-top">
              <span className="blp-label">Client Portal</span>
              <h1>
                Sign in or <em>request access.</em>
              </h1>
              <p>
                The SMIC360 client portal is open to invited clients. Sign in if you already have an
                account. If you do not have one yet, send a request and our team will contact you.
              </p>
            </div>

            {/* Card */}
            <section className="blp-card" aria-label="Client portal access">
              <div className="blp-ch">
                <div className="blp-ch-icon"><IconLock /></div>
                <div>
                  <div className="blp-ch-title">{cardTitle}</div>
                  <div className="blp-ch-sub">{cardSub}</div>
                </div>
              </div>

              <div className="blp-cb">
                {mode !== 'forgot' && (
                  <div className="blp-tabs" role="tablist" aria-label="Portal access">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === 'login'}
                      className={`blp-tab${mode === 'login' ? ' active' : ''}`}
                      onClick={() => switchMode('login')}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === 'register'}
                      className={`blp-tab${mode === 'register' ? ' active' : ''}`}
                      onClick={() => switchMode('register')}
                    >
                      Request Access
                    </button>
                  </div>
                )}

                {mode === 'login' && !done && (
                  <div className="blp-note">
                    Client portal access is by invitation only. To request access, use the{' '}
                    <strong>Request Access</strong> tab or email{' '}
                    <a href="mailto:info@smic360.com">info@smic360.com</a>.
                  </div>
                )}

                {error && (
                  <div className="blp-err" role="alert">
                    {error}
                  </div>
                )}

                {/* ── LOGIN ── */}
                {mode === 'login' && !done && (
                  <form onSubmit={handleLogin}>
                    <div className="blp-fg">
                      <label htmlFor="blp-login-email">Email Address</label>
                      <input
                        id="blp-login-email"
                        type="email"
                        placeholder="you@company.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        required
                        autoComplete="email"
                      />
                    </div>
                    <div className="blp-fg">
                      <label htmlFor="blp-login-password">Password</label>
                      <div className="blp-pw">
                        <input
                          id="blp-login-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          required
                          autoComplete="current-password"
                        />
                        <button
                          type="button"
                          className="blp-eye"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? 'Hide' : 'Show'}
                        </button>
                      </div>
                    </div>
                    <div className="blp-meta">
                      <label className="blp-remember">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                        />
                        Remember me
                      </label>
                      <button
                        type="button"
                        className="blp-link-btn"
                        onClick={() => switchMode('forgot')}
                      >
                        Forgot password?
                      </button>
                    </div>
                    <button type="submit" className="blp-btn" disabled={loading}>
                      {loading ? (
                        <>
                          <span className="blp-spin" /> Signing In…
                        </>
                      ) : (
                        <>Sign In <IconArrow /></>
                      )}
                    </button>
                    <div className="blp-divider">or</div>
                    <p className="blp-alt">
                      Need access?{' '}
                      <button
                        type="button"
                        className="blp-link-btn"
                        onClick={() => switchMode('register')}
                      >
                        Request portal access
                      </button>
                    </p>
                  </form>
                )}

                {/* ── REGISTER ── */}
                {mode === 'register' && !done && (
                  <form onSubmit={handleRegister}>
                    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="blp-hp" />
                    <div className="blp-row">
                      <div className="blp-fg">
                        <label htmlFor="blp-reg-name">Full Name *</label>
                        <input
                          id="blp-reg-name"
                          type="text"
                          placeholder="John Doe"
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          required
                          autoComplete="name"
                        />
                      </div>
                      <div className="blp-fg">
                        <label htmlFor="blp-reg-company">Company *</label>
                        <input
                          id="blp-reg-company"
                          type="text"
                          placeholder="Company Ltd"
                          value={regCompany}
                          onChange={(e) => setRegCompany(e.target.value)}
                          required
                          autoComplete="organization"
                        />
                      </div>
                    </div>
                    <div className="blp-row">
                      <div className="blp-fg">
                        <label htmlFor="blp-reg-email">Email *</label>
                        <input
                          id="blp-reg-email"
                          type="email"
                          placeholder="you@company.com"
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          required
                          autoComplete="email"
                        />
                      </div>
                      <div className="blp-fg">
                        <label htmlFor="blp-reg-phone">Phone *</label>
                        <input
                          id="blp-reg-phone"
                          type="tel"
                          placeholder="024 XXX XXXX"
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          required
                          autoComplete="tel"
                        />
                      </div>
                    </div>
                    <div className="blp-fg">
                      <label htmlFor="blp-reg-service">Service Interest *</label>
                      <select
                        id="blp-reg-service"
                        value={regService}
                        onChange={(e) => setRegService(e.target.value)}
                        required
                      >
                        <option value="">Select a service…</option>
                        <option>Advertising &amp; Marketing</option>
                        <option>Real Estate Development</option>
                        <option>Procurement &amp; Supply</option>
                        <option>Multiple Services</option>
                      </select>
                    </div>
                    <button type="submit" className="blp-btn" disabled={loading}>
                      {loading ? (
                        <>
                          <span className="blp-spin" /> Submitting…
                        </>
                      ) : (
                        <>Request Access <IconArrow /></>
                      )}
                    </button>
                    <div className="blp-divider">or</div>
                    <p className="blp-alt">
                      Already invited?{' '}
                      <button
                        type="button"
                        className="blp-link-btn"
                        onClick={() => switchMode('login')}
                      >
                        Sign in
                      </button>
                    </p>
                    <p className="blp-consent">
                      We use these details only to manage your access request. See our{' '}
                      <Link href="/privacy">Privacy Policy</Link>. Do not send passwords or sensitive
                      information.
                    </p>
                  </form>
                )}

                {/* ── FORGOT ── */}
                {mode === 'forgot' && !done && (
                  <form onSubmit={handleForgot}>
                    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="blp-hp" />
                    <div className="blp-fg">
                      <label htmlFor="blp-forgot-email">Registered Email Address</label>
                      <input
                        id="blp-forgot-email"
                        type="email"
                        placeholder="you@company.com"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        required
                        autoComplete="email"
                      />
                    </div>
                    <button type="submit" className="blp-btn" disabled={loading}>
                      {loading ? (
                        <>
                          <span className="blp-spin" /> Sending…
                        </>
                      ) : (
                        <>Send Reset Request <IconArrow /></>
                      )}
                    </button>
                    <div className="blp-divider">or</div>
                    <p className="blp-alt">
                      <button
                        type="button"
                        className="blp-link-btn"
                        onClick={() => switchMode('login')}
                      >
                        ← Back to Sign In
                      </button>
                    </p>
                  </form>
                )}

                {/* ── SUCCESS ── */}
                {done && mode === 'register' && (
                  <div className="blp-ok" role="status">
                    <div className="blp-ok-icon"><IconCheck /></div>
                    <strong>Request received!</strong>
                    <p>
                      Our team will review your request and contact you within 1 business day.
                    </p>
                    <button
                      type="button"
                      className="blp-btn blp-btn-outline"
                      onClick={() => switchMode('login')}
                    >
                      Back to Sign In
                    </button>
                  </div>
                )}
                {done && mode === 'forgot' && (
                  <div className="blp-ok" role="status">
                    <div className="blp-ok-icon"><IconCheck /></div>
                    <strong>Request received!</strong>
                    <p>
                      Our team will contact you within 2 business hours. You can also email{' '}
                      <a href="mailto:info@smic360.com">info@smic360.com</a>.
                    </p>
                    <button
                      type="button"
                      className="blp-btn blp-btn-outline"
                      onClick={() => switchMode('login')}
                    >
                      Back to Sign In
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Steps + help (below the card on phones) */}
            <div className="blp-more">
              <ol className="blp-steps">
                <li>
                  <span className="blp-step-num">01</span>
                  <span>
                    <span className="blp-step-title">Request access</span>
                    <span className="blp-step-desc">Tell us your company and the service you need.</span>
                  </span>
                </li>
                <li>
                  <span className="blp-step-num">02</span>
                  <span>
                    <span className="blp-step-title">We review it</span>
                    <span className="blp-step-desc">Our team checks your request and contacts you within 1 business day.</span>
                  </span>
                </li>
                <li>
                  <span className="blp-step-num">03</span>
                  <span>
                    <span className="blp-step-title">Sign in</span>
                    <span className="blp-step-desc">Once approved, use your invited email to sign in here.</span>
                  </span>
                </li>
              </ol>
              <div className="blp-help">
                <a href="mailto:info@smic360.com"><IconMail /> info@smic360.com</a>
                <a href="tel:+233244783099"><IconPhone /> 024 478 3099</a>
              </div>
            </div>
          </div>
        </main>

        <footer className="blp-foot">
          <a
            href="https://www.linkedin.com/in/augustine-nyaaba-580295108/"
            target="_blank"
            rel="noopener noreferrer"
          >
            © 2027 SMIC360 Limited
          </a>{' '}
          · <Link href="/privacy">Privacy</Link> · <Link href="/cookies">Cookies</Link> ·{' '}
          <Link href="/terms">Terms</Link> · <a href="mailto:info@smic360.com">info@smic360.com</a> ·{' '}
          <a href="tel:0244783099">024 478 3099</a>
        </footer>
      </div>
    </>
  );
}
