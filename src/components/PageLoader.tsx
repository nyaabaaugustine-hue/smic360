'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { clImg } from '@/components/ui/cloudinary';

/* ─────────────────────────────────────────────────────────────────
   SMIC360 PAGE LOADER
   Minimal, premium, clutter-free.

   Concept: a quiet dark stage with a soft green glow. The logo sits
   inside one thin rotating ring, the wordmark fades in, and a single
   hairline progress bar sweeps below. Exit is a soft fade with a
   small scale and lift. No panels, no brackets, no pills.
   ───────────────────────────────────────────────────────────────── */

export default function PageLoader() {
  const [phase, setPhase] = useState<'loading' | 'done' | 'gone'>('loading');

  useEffect(() => {
    // Do not wait for images or fonts. Exit after a short fixed beat.
    const timer = setTimeout(() => setPhase('done'), 160);
    return () => clearTimeout(timer);
  }, []);

  // After exit animation, fully unmount from DOM
  useEffect(() => {
    if (phase === 'done') {
      const t = setTimeout(() => setPhase('gone'), 360);
      return () => clearTimeout(t);
    }
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <>
      <style>{`
        #smic-loader {
          position: fixed;
          inset: 0;
          z-index: 2147483647;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #070303;
          overflow: hidden;
          pointer-events: all;
          transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        #smic-loader.done {
          opacity: 0;
          pointer-events: none;
        }

        /* Soft breathing glow behind the mark */
        #smic-loader .sml-glow {
          position: absolute;
          width: 620px;
          height: 620px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(76, 224, 167, 0.14) 0%, rgba(76, 224, 167, 0.04) 38%, transparent 68%);
          animation: sml-breathe 3.2s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes sml-breathe {
          0%, 100% { opacity: 0.55; transform: scale(0.96); }
          50%      { opacity: 1;    transform: scale(1.06); }
        }

        /* Centre stack */
        #smic-loader .sml-stage {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 24px;
          transition: opacity 0.4s ease, transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        #smic-loader.done .sml-stage {
          opacity: 0;
          transform: translateY(-10px) scale(0.97);
        }

        /* Logo + single thin ring */
        #smic-loader .sml-mark {
          position: relative;
          width: 88px;
          height: 88px;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: sml-mark-in 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes sml-mark-in {
          from { opacity: 0; transform: scale(0.82); }
          to   { opacity: 1; transform: scale(1); }
        }

        #smic-loader .sml-ring {
          position: absolute;
          inset: -14px;
          border-radius: 50%;
          background: conic-gradient(from 0deg, rgba(76, 224, 167, 0) 0deg, rgba(76, 224, 167, 0) 210deg, #4CE0A7 340deg, #4CE0A7 360deg);
          -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px));
          mask: radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px));
          animation: sml-spin 1.5s linear infinite;
        }
        @keyframes sml-spin { to { transform: rotate(360deg); } }

        #smic-loader .sml-logo {
          width: 88px;
          height: 88px;
          border-radius: 22px;
          object-fit: cover;
          display: block;
          box-shadow:
            0 18px 48px rgba(0, 0, 0, 0.55),
            0 0 0 1px rgba(226, 220, 207, 0.08);
        }

        /* Wordmark */
        #smic-loader .sml-brand {
          margin-top: 26px;
          font-family: 'Geist', 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.46em;
          text-indent: 0.46em;
          text-transform: uppercase;
          color: #e2dccf;
          animation: sml-rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.08s both;
        }

        /* Hairline progress */
        #smic-loader .sml-track {
          position: relative;
          width: 148px;
          height: 1px;
          margin-top: 20px;
          background: rgba(226, 220, 207, 0.14);
          overflow: hidden;
          animation: sml-rise 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.16s both;
        }
        #smic-loader .sml-bar {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 42%;
          border-radius: 1px;
          background: linear-gradient(90deg, rgba(76, 224, 167, 0), #4CE0A7 60%, rgba(76, 224, 167, 0.9));
          animation: sml-sweep 1.25s cubic-bezier(0.45, 0, 0.55, 1) infinite;
        }
        @keyframes sml-sweep {
          0%   { left: -45%; }
          100% { left: 100%; }
        }

        @keyframes sml-rise {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 480px) {
          #smic-loader .sml-glow { width: 420px; height: 420px; }
          #smic-loader .sml-mark { width: 76px; height: 76px; }
          #smic-loader .sml-logo { width: 76px; height: 76px; border-radius: 19px; }
          #smic-loader .sml-brand { font-size: 12px; margin-top: 22px; }
          #smic-loader .sml-track { width: 124px; margin-top: 18px; }
        }

        @media (prefers-reduced-motion: reduce) {
          #smic-loader,
          #smic-loader .sml-stage,
          #smic-loader .sml-mark,
          #smic-loader .sml-brand,
          #smic-loader .sml-track {
            animation: none !important;
            transition: none !important;
          }
          #smic-loader .sml-ring { animation: none; opacity: 0.5; }
          #smic-loader .sml-glow { animation: none; }
          #smic-loader .sml-bar {
            animation: none;
            left: 0;
            width: 100%;
            opacity: 0.8;
          }
        }
      `}</style>

      <div id="smic-loader" className={phase === 'done' ? 'done' : ''} role="status" aria-live="polite" aria-label="Loading SMIC360">
        <div className="sml-glow" aria-hidden="true" />
        <div className="sml-stage">
          <div className="sml-mark">
            <div className="sml-ring" aria-hidden="true" />
            <Image
              className="sml-logo"
              src={clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg', 176)}
              alt="SMIC360"
              width={88}
              height={88}
              priority
            />
          </div>
          <div className="sml-brand">SMIC360</div>
          <div className="sml-track" aria-hidden="true">
            <div className="sml-bar" />
          </div>
        </div>
      </div>
    </>
  );
}
