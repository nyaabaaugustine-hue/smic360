'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { submitForm } from '@/lib/forms';
import { trackLead } from '@/lib/analytics';

const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

function getTargetTime(): number {
  if (typeof window === 'undefined') return Date.now() + THREE_DAYS_MS;
  const stored = window.localStorage.getItem('smic-coming-soon-end');
  if (stored) {
    const t = parseInt(stored, 10);
    if (!isNaN(t) && t > Date.now()) return t;
  }
  const t = Date.now() + THREE_DAYS_MS;
  window.localStorage.setItem('smic-coming-soon-end', String(t));
  return t;
}

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export default function ComingSoonPage() {
  const [target, setTarget] = useState<number | null>(null);
  const [now, setNow] = useState<number>(Date.now());
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyLoading, setNotifyLoading] = useState(false);
  const [notifyDone, setNotifyDone] = useState(false);
  const [notifyError, setNotifyError] = useState('');

  const handleNotify = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotifyLoading(true);
    setNotifyError('');
    const fd = new FormData(e.currentTarget);
    const result = await submitForm('notify', fd);
    if (result.ok) {
      setNotifyDone(true);
      setNotifyEmail('');
      trackLead('coming_soon_notify');
    } else {
      setNotifyError('Could not sign you up. Please try again.');
    }
    setNotifyLoading(false);
  };

  useEffect(() => {
    setTarget(getTargetTime());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = target ? Math.max(0, target - now) : THREE_DAYS_MS;
  const days = Math.floor(remaining / (24 * 60 * 60 * 1000));
  const hours = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const mins = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
  const secs = Math.floor((remaining % (60 * 1000)) / 1000);

  return (
    <>
      <style>{`
        .cs-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background:
            radial-gradient(ellipse 80% 60% at 50% -20%, rgba(0,180,216,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 80% 110%, rgba(255,193,7,0.08) 0%, transparent 60%),
            #040e1d;
          color: #fff;
          font-family: 'Outfit', sans-serif;
        }
        .cs-main {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 24px;
          text-align: center;
        }
        .cs-inner {
          max-width: 760px;
          width: 100%;
        }
        .cs-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border: 1px solid rgba(255,193,7,0.35);
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #FFC107;
          margin-bottom: 28px;
        }
        .cs-badge::before {
          content: '';
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #FFC107;
          box-shadow: 0 0 0 4px rgba(255,193,7,0.2);
          animation: csPulse 1.6s ease-in-out infinite;
        }
        @keyframes csPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.85); }
        }
        .cs-title {
          font-family: 'Oswald', sans-serif;
          font-size: clamp(40px, 8vw, 88px);
          font-weight: 700;
          line-height: 1.05;
          margin-bottom: 18px;
          background: linear-gradient(135deg, #fff 0%, #FFC107 60%, #00b4d8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .cs-sub {
          font-size: clamp(15px, 2vw, 18px);
          color: rgba(255,255,255,0.62);
          line-height: 1.7;
          max-width: 560px;
          margin: 0 auto 48px;
        }
        .cs-timer {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          max-width: 520px;
          margin: 0 auto 48px;
        }
        .cs-unit {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 20px 8px;
          backdrop-filter: blur(8px);
        }
        .cs-num {
          font-family: 'Oswald', sans-serif;
          font-size: clamp(32px, 6vw, 56px);
          font-weight: 700;
          line-height: 1;
          color: #FFC107;
          font-variant-numeric: tabular-nums;
        }
        .cs-label {
          margin-top: 8px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.45);
        }
        .cs-form {
          display: flex;
          gap: 10px;
          max-width: 460px;
          margin: 0 auto 24px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .cs-input {
          flex: 1 1 240px;
          padding: 13px 18px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.05);
          color: #fff;
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .cs-input:focus {
          border-color: #FFC107;
          box-shadow: 0 0 0 3px rgba(255,193,7,0.2);
        }
        .cs-btn {
          padding: 13px 26px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #FFC107, #D4A017);
          color: #071628;
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 18px rgba(255,193,7,0.3);
        }
        .cs-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(255,193,7,0.45); }
        .cs-note {
          font-size: 12px;
          color: rgba(255,255,255,0.4);
        }
        .cs-links {
          display: flex;
          gap: 18px;
          justify-content: center;
          margin-top: 32px;
        }
        .cs-link {
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          transition: color 0.2s;
        }
        .cs-link:hover { color: #FFC107; }
        @media (max-width: 480px) {
          .cs-timer { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

      <div className="cs-page">
        <Navbar onBookClick={() => {}} />

        <main className="cs-main" id="main-content">
          <div className="cs-inner">
            <span className="cs-badge">Under Maintenance</span>
            <h1 className="cs-title">We&apos;ll Be Back Soon</h1>
            <p className="cs-sub">
              We are polishing the SMIC360 experience. Our team is working hard
              behind the scenes to bring you something better. Thank you for
              your patience.
            </p>

            <div className="cs-timer" aria-label="Countdown timer">
              <div className="cs-unit">
                <div className="cs-num">{pad(days)}</div>
                <div className="cs-label">Days</div>
              </div>
              <div className="cs-unit">
                <div className="cs-num">{pad(hours)}</div>
                <div className="cs-label">Hours</div>
              </div>
              <div className="cs-unit">
                <div className="cs-num">{pad(mins)}</div>
                <div className="cs-label">Minutes</div>
              </div>
              <div className="cs-unit">
                <div className="cs-num">{pad(secs)}</div>
                <div className="cs-label">Seconds</div>
              </div>
            </div>

            {!notifyDone ? (
              <form className="cs-form" onSubmit={handleNotify}>
                <input type="hidden" name="_form" value="notify" />
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
                <input
                  type="email"
                  name="email"
                  className="cs-input"
                  aria-label="Email address for launch notification"
                  placeholder="Get notified when we launch"
                  required
                  autoComplete="email"
                  inputMode="email"
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                />
                <button type="submit" className="cs-btn" disabled={notifyLoading}>
                  {notifyLoading ? 'Sending…' : 'Notify Me'}
                </button>
              </form>
            ) : (
              <p className="cs-sub" role="status">✔ You are on the list. We will email you when we launch.</p>
            )}
            {notifyError && (
              <p className="cs-note" role="alert" style={{ color: '#ff9b8f' }}>{notifyError}</p>
            )}
            <p className="cs-note">
              No spam. Only one launch email. We use your email only for this notice. See our <Link href="/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</Link>.
            </p>

            <div className="cs-links">
              <Link href="/" className="cs-link">
                Home
              </Link>
              <Link href="/contact" className="cs-link">
                Contact
              </Link>
              <a
                href="https://wa.me/233244783099"
                className="cs-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </main>

        <Footer onBookClick={() => {}} />
      </div>
    </>
  );
}
