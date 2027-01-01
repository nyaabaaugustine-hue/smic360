'use client';
import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { trackLead } from '@/lib/analytics';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIME_SLOTS = [
  { value: '08:00', label: '8:00 AM' },
  { value: '09:00', label: '9:00 AM' },
  { value: '10:00', label: '10:00 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '13:00', label: '1:00 PM' },
  { value: '14:00', label: '2:00 PM' },
  { value: '15:00', label: '3:00 PM' },
  { value: '16:00', label: '4:00 PM' },
];
const STORAGE_KEY = 'smic-booking-requests';

type Slot = { date: string; time: string };

function slotLabel(time: string) {
  return TIME_SLOTS.find((s) => s.value === time)?.label || time;
}

function loadSlots(): Slot[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(list)) return [];
    return list.filter(
      (r): r is Slot => typeof r?.date === 'string' && typeof r?.time === 'string'
    );
  } catch {
    return [];
  }
}

function saveSlot(slot: Slot) {
  try {
    const list = loadSlots();
    if (!list.some((r) => r.date === slot.date && r.time === slot.time)) {
      list.push(slot);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }
  } catch {
    // ignore storage errors
  }
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [requestedSlots, setRequestedSlots] = useState<Slot[]>([]);
  const [requestedSlotLabel, setRequestedSlotLabel] = useState('');
  const [error, setError] = useState('');
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Reset form on open and load slots already requested from this browser
  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setSelectedService('');
      setPreferredDate('');
      setPreferredTime('');
      setError('');
      setRequestedSlotLabel('');
      setRequestedSlots(loadSlots());
    }
  }, [isOpen]);

  // ESC to close, Tab stays inside the dialog, focus moves in and returns on close
  useEffect(() => {
    if (!isOpen) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = setTimeout(() => dialogRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab') {
        const root = dialogRef.current;
        if (!root) return;
        const list = Array.from(
          root.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled])'
          )
        ).filter((el) => el.offsetParent !== null);
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === root)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      prevFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  // Scroll lock — lock html overflow (same technique as TeamModal)
  useEffect(() => {
    if (!mounted) return;
    if (isOpen) {
      const w = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.overflow = 'hidden';
      document.documentElement.style.paddingRight = w + 'px';
    } else {
      document.documentElement.style.overflow = '';
      document.documentElement.style.paddingRight = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.documentElement.style.paddingRight = '';
    };
  }, [isOpen, mounted]);

  const todayStr = new Date().toISOString().split('T')[0];

  const isSlotTaken = (date: string, time: string) =>
    !!date && !!time && requestedSlots.some((r) => r.date === date && r.time === time);

  const dateTakenSlots = preferredDate
    ? requestedSlots.filter((r) => r.date === preferredDate)
    : [];

  const holidayError = preferredDate
    ? new Date(`${preferredDate}T00:00:00`).getDay() === 0
      ? 'We are closed on Sundays. Pick a date from Monday to Saturday.'
      : ''
    : '';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const formData = new FormData(e.currentTarget);

    if (!selectedService) {
      setError('Select the service you need.');
      return;
    }
    if (!preferredDate || !preferredTime) {
      setError('Pick a date and a time slot for your request.');
      return;
    }
    if (holidayError) {
      setError(holidayError);
      return;
    }
    if (preferredDate < todayStr) {
      setError('Pick a date from today or later.');
      return;
    }
    if (loadSlots().some((r) => r.date === preferredDate && r.time === preferredTime)) {
      setError('You already requested this slot from this browser. Pick another slot.');
      return;
    }

    setLoading(true);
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
        saveSlot({ date: preferredDate, time: preferredTime });
        setRequestedSlots(loadSlots());
        setRequestedSlotLabel(
          `${new Date(`${preferredDate}T00:00:00`).toLocaleDateString('en-GB', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })} at ${slotLabel(preferredTime)}`
        );
        setSubmitted(true);
        trackLead('booking_modal', { service: selectedService, date: preferredDate, time: preferredTime });
        setTimeout(() => {
          onCloseRef.current();
        }, 5000);
      } else {
        setError('Could not send your request. Please try again or call 024 478 3099.');
      }
    } catch (err) {
      console.error('Form submit error:', err);
      setError('Could not send your request. Check your connection and try again.');
    }
    setLoading(false);
  };

  const handleClose = () => onClose();

  const services = [
    { label: 'Marketing', value: 'Advertising & Marketing' },
    { label: 'Real Estate', value: 'Real Estate Development' },
    { label: 'Procurement', value: 'Procurement & Supply' },
  ];

  const modalContent = (
    <div
      className="bkm-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bm-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <style>{`
        .bkm-overlay {
          position: fixed; inset: 0; z-index: 2147483647;
          background: rgba(7,3,3,0.84);
          -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
          display: flex; justify-content: center; align-items: flex-start;
          padding: 24px 16px;
          overflow-y: auto;
          font-family: 'Inter', sans-serif;
        }
        .bkm-wrap {
          position: relative;
          width: 100%; max-width: 580px;
          margin: auto;
          background: #fdfaf8; color: #070303;
          border-radius: 20px; overflow: hidden;
          box-shadow: 0 32px 90px rgba(0,0,0,0.55);
          animation: bkmIn 0.4s cubic-bezier(0.16,1,0.3,1) both;
          outline: none;
        }
        @keyframes bkmIn { from { opacity: 0; transform: translateY(24px) scale(0.97); } to { opacity: 1; transform: none; } }
        .bkm-head {
          position: relative;
          background: #0e0b0a; color: #e2dccf;
          padding: 30px 34px 24px;
          border-bottom: 3px solid #4ce0a7;
        }
        .bkm-eyebrow {
          display: block;
          font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600;
          letter-spacing: 1.6px; text-transform: uppercase; color: #4ce0a7;
          margin-bottom: 10px;
        }
        .bkm-title {
          font-family: 'Lora', serif; font-size: clamp(1.6rem, 3vw, 2rem); font-weight: 600;
          line-height: 1.15; color: #e2dccf; margin: 0; padding-right: 44px;
        }
        .bkm-sub {
          font-size: 0.9rem; line-height: 1.65; color: rgba(226,220,207,0.68);
          margin: 10px 0 0; max-width: 42ch;
        }
        .bkm-close {
          position: absolute; top: 20px; right: 20px;
          width: 38px; height: 38px; border-radius: 50%;
          background: rgba(226,220,207,0.08); border: 1px solid rgba(226,220,207,0.22);
          color: #e2dccf; display: flex; align-items: center; justify-content: center;
          cursor: pointer; font-size: 15px; line-height: 1;
          transition: background 0.2s, transform 0.2s;
        }
        .bkm-close:hover { background: rgba(226,220,207,0.18); transform: rotate(90deg); }
        .bkm-body { padding: 28px 34px 30px; }
        .bkm-group { display: flex; flex-direction: column; gap: 6px; margin: 0 0 16px; border: 0; padding: 0; min-width: 0; }
        .bkm-label {
          font-family: 'Geist', sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: 1.2px; text-transform: uppercase; color: rgba(7,3,3,0.62);
          padding: 0; margin: 0;
        }
        .bkm-group input:not([type="radio"]):not([type="hidden"]),
        .bkm-group textarea {
          width: 100%; box-sizing: border-box;
          padding: 12px 14px; border-radius: 10px;
          border: 1px solid rgba(7,3,3,0.14);
          background: #fff; color: #070303;
          font-family: 'Inter', sans-serif; font-size: 0.95rem;
          outline: none; transition: border-color 0.2s, box-shadow 0.2s;
        }
        .bkm-group input::placeholder, .bkm-group textarea::placeholder { color: rgba(7,3,3,0.35); }
        .bkm-group input:not([type="radio"]):focus, .bkm-group textarea:focus {
          border-color: #070303; box-shadow: 0 0 0 3px rgba(76,224,167,0.45);
        }
        .bkm-group textarea { resize: vertical; min-height: 92px; }
        .bkm-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .bkm-services { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
        .bkm-svc {
          position: relative; display: flex; align-items: center; gap: 8px;
          padding: 13px 12px; border: 1px solid rgba(7,3,3,0.14); border-radius: 10px;
          background: #fff; cursor: pointer; user-select: none;
          font-family: 'Geist', sans-serif; font-size: 13px; font-weight: 600;
          color: rgba(7,3,3,0.72);
          transition: border-color 0.2s, background 0.2s, color 0.2s, box-shadow 0.2s;
        }
        .bkm-svc:hover { border-color: rgba(7,3,3,0.4); }
        .bkm-svc.selected {
          border-color: #070303; background: #070303; color: #e2dccf;
          box-shadow: 0 6px 18px rgba(7,3,3,0.18);
        }
        .bkm-svc input { position: absolute; opacity: 0; pointer-events: none; }
        .bkm-svc-dot {
          width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0;
          border: 1.5px solid currentColor; opacity: 0.5;
        }
        .bkm-svc.selected .bkm-svc-dot { background: #4ce0a7; border-color: #4ce0a7; opacity: 1; }
        .bkm-slots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .bkm-slot {
          padding: 10px 6px; border-radius: 8px;
          border: 1px solid rgba(7,3,3,0.14); background: #fff; color: #070303;
          font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 600;
          text-align: center; cursor: pointer;
          transition: border-color 0.2s, background 0.2s, color 0.2s;
        }
        .bkm-slot:hover:not(:disabled) { border-color: #070303; }
        .bkm-slot[aria-pressed="true"] { background: #070303; border-color: #070303; color: #4ce0a7; }
        .bkm-slot:disabled {
          background: #f1eeea; color: rgba(7,3,3,0.32); border-color: transparent;
          text-decoration: line-through; cursor: not-allowed;
        }
        .bkm-hint { font-size: 12px; line-height: 1.5; color: rgba(7,3,3,0.55); margin: 2px 0 0; }
        .bkm-field-err { font-size: 12px; line-height: 1.5; color: #b42318; margin: 2px 0 0; }
        .bkm-error {
          font-size: 13px; line-height: 1.5; color: #912018;
          background: #fef0ee; border: 1px solid #f7c7c0;
          border-radius: 10px; padding: 10px 14px; margin: 0 0 14px;
        }
        .bkm-note { font-size: 12px; line-height: 1.6; color: rgba(7,3,3,0.55); margin: 0 0 16px; }
        .bkm-submit {
          width: 100%; display: flex; align-items: center; justify-content: center; gap: 10px;
          padding: 15px 22px; border: 0; border-radius: 10px;
          background: #4ce0a7; color: #070303;
          font-family: 'IBM Plex Mono', monospace; font-size: 13px; font-weight: 600; letter-spacing: 0.4px;
          cursor: pointer; transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
        }
        .bkm-submit:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 12px 26px rgba(76,224,167,0.35); }
        .bkm-submit:disabled { opacity: 0.65; cursor: not-allowed; }
        .bkm-spinner {
          width: 15px; height: 15px; border-radius: 50%;
          border: 2px solid rgba(7,3,3,0.25); border-top-color: #070303;
          animation: bkmSpin 0.7s linear infinite;
        }
        @keyframes bkmSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .bkm-privacy { text-align: center; font-size: 12px; line-height: 1.6; color: rgba(7,3,3,0.55); margin: 12px 0 0; }
        .bkm-privacy a { color: #070303; text-decoration: underline; }
        .bkm-close:focus-visible, .bkm-submit:focus-visible, .bkm-btn:focus-visible { outline: 2px solid #4ce0a7; outline-offset: 2px; }
        .bkm-slot:focus-visible { outline: 2px solid #070303; outline-offset: 2px; }
        .bkm-svc:has(input:focus-visible) { outline: 2px solid #070303; outline-offset: 2px; }
        .bkm-success { padding: 48px 34px 40px; text-align: center; }
        .bkm-success-icon {
          width: 64px; height: 64px; margin: 0 auto 20px; border-radius: 50%;
          background: #070303; color: #4ce0a7;
          display: flex; align-items: center; justify-content: center; font-size: 26px;
        }
        .bkm-success-title {
          font-family: 'Lora', serif; font-size: 1.75rem; font-weight: 600;
          color: #070303; margin: 0 0 12px;
        }
        .bkm-success p { color: rgba(7,3,3,0.65); font-size: 0.95rem; line-height: 1.7; max-width: 40ch; margin: 0 auto; }
        .bkm-success-btns { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 26px; }
        .bkm-btn {
          display: inline-flex; align-items: center; justify-content: center;
          font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; font-weight: 600; letter-spacing: 0.4px;
          padding: 12px 22px; border-radius: 8px; text-decoration: none; cursor: pointer;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
        }
        .bkm-btn-primary { background: #070303; color: #e2dccf; border: 1px solid #070303; }
        .bkm-btn-primary:hover { background: #0e0b0a; transform: translateY(-1px); }
        .bkm-btn-ghost { background: transparent; color: #070303; border: 1px solid rgba(7,3,3,0.22); }
        .bkm-btn-ghost:hover { border-color: #070303; background: rgba(7,3,3,0.04); }
        @media (max-width: 560px) {
          .bkm-head { padding: 24px 20px 20px; }
          .bkm-body { padding: 22px 20px 24px; }
          .bkm-row { grid-template-columns: 1fr; gap: 0; }
          .bkm-services { grid-template-columns: 1fr; }
          .bkm-success { padding: 40px 20px 32px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .bkm-wrap { animation: none; }
          .bkm-close, .bkm-submit, .bkm-btn { transition: none; }
        }
      `}</style>

      <div className="bkm-wrap" ref={dialogRef} tabIndex={-1}>
        {!submitted ? (
          <>
            <div className="bkm-head">
              <button className="bkm-close" onClick={handleClose} type="button" aria-label="Close">
                ✕
              </button>
              <span className="bkm-eyebrow">Free consultation</span>
              <h2 className="bkm-title" id="bm-title">Request A Consultation</h2>
              <p className="bkm-sub">
                This is a request, not a confirmed booking. We check availability and reply within 2 business hours.
              </p>
            </div>
            <div className="bkm-body">
              <form onSubmit={handleSubmit} noValidate={false}>
                <input type="hidden" name="_form" value="booking" />
                <input type="hidden" name="service" value={selectedService} />
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
                />

                <fieldset className="bkm-group">
                  <legend className="bkm-label" style={{ marginBottom: 2 }}>What can we help you with? *</legend>
                  <div className="bkm-services">
                    {services.map((s) => {
                      const active = selectedService === s.value;
                      return (
                        <label key={s.value} className={`bkm-svc${active ? ' selected' : ''}`}>
                          <input
                            type="radio"
                            name="service_choice"
                            value={s.value}
                            checked={active}
                            onChange={() => setSelectedService(s.value)}
                          />
                          <span className="bkm-svc-dot" aria-hidden="true" />
                          <span>{s.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="bkm-row">
                  <div className="bkm-group">
                    <label className="bkm-label" htmlFor="bk-name">Full Name *</label>
                    <input id="bk-name" type="text" name="name" placeholder="Your full name" required autoComplete="name" />
                  </div>
                  <div className="bkm-group">
                    <label className="bkm-label" htmlFor="bk-email">Email Address *</label>
                    <input id="bk-email" type="email" name="email" placeholder="your@email.com" required autoComplete="email" inputMode="email" />
                  </div>
                </div>

                <div className="bkm-row">
                  <div className="bkm-group">
                    <label className="bkm-label" htmlFor="bk-phone">Phone Number</label>
                    <input id="bk-phone" type="tel" name="phone" placeholder="024 XXX XXXX" autoComplete="tel" inputMode="tel" />
                  </div>
                  <div className="bkm-group">
                    <label className="bkm-label" htmlFor="bk-company">Company / Organisation</label>
                    <input id="bk-company" type="text" name="company" placeholder="Your company name" autoComplete="organization" />
                  </div>
                </div>

                <div className="bkm-group">
                  <label className="bkm-label" htmlFor="bk-date">Requested Date *</label>
                  <input
                    id="bk-date"
                    type="date"
                    name="requested_date"
                    min={todayStr}
                    value={preferredDate}
                    onChange={(e) => {
                      setPreferredDate(e.target.value);
                      setPreferredTime('');
                      setError('');
                    }}
                    required
                    aria-invalid={holidayError ? true : undefined}
                    aria-describedby={holidayError ? 'bk-date-err' : undefined}
                  />
                  {holidayError && (
                    <p className="bkm-field-err" id="bk-date-err" role="alert">{holidayError}</p>
                  )}
                </div>

                <div className="bkm-group">
                  <span className="bkm-label" id="bk-time-label">Requested Time Slot (Monday to Saturday, 8:00 AM – 4:00 PM) *</span>
                  <div className="bkm-slots" role="group" aria-labelledby="bk-time-label">
                    {TIME_SLOTS.map((slot) => {
                      const taken = isSlotTaken(preferredDate, slot.value);
                      const active = preferredTime === slot.value;
                      return (
                        <button
                          key={slot.value}
                          type="button"
                          className="bkm-slot"
                          disabled={taken}
                          onClick={() => {
                            setPreferredTime(slot.value);
                            setError('');
                          }}
                          aria-pressed={active}
                          title={taken ? 'Already requested from this browser' : undefined}
                        >
                          {slot.label}
                        </button>
                      );
                    })}
                  </div>
                  {dateTakenSlots.length > 0 && (
                    <p className="bkm-hint">
                      Struck-out slots were already requested from this browser. Pick another slot.
                    </p>
                  )}
                </div>

                <div className="bkm-group">
                  <label className="bkm-label" htmlFor="bk-message">Message</label>
                  <textarea
                    id="bk-message"
                    name="message"
                    placeholder="Tell us briefly about your project or need..."
                  />
                </div>

                {error && (
                  <p className="bkm-error" role="alert">{error}</p>
                )}

                <p className="bkm-note">
                  Your slot is a request only. We will confirm availability by email. A slot is not held until we confirm it.
                </p>

                <button type="submit" className="bkm-submit" disabled={loading}>
                  {loading ? (
                    <>
                      <span className="bkm-spinner" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    'Submit Request →'
                  )}
                </button>
                <p className="bkm-privacy">
                  We use your details only to process this request. See our <a href="/privacy">Privacy Policy</a>.
                </p>
              </form>
            </div>
          </>
        ) : (
          <div className="bkm-success" role="status">
            <div className="bkm-success-icon" aria-hidden="true">✓</div>
            <h2 className="bkm-success-title" id="bm-title">Request Sent</h2>
            <p>
              Your slot request{requestedSlotLabel ? ` for ${requestedSlotLabel}` : ''} was sent to SMIC360.
              This is a request, not a confirmed booking. We will confirm availability by email within 2 business hours.
            </p>
            <div className="bkm-success-btns">
              <button onClick={handleClose} type="button" className="bkm-btn bkm-btn-primary">
                Close
              </button>
              <a
                href="https://wa.me/233244783099?text=Hi%20SMIC360%2C%20I%20just%20submitted%20an%20enquiry%20via%20your%20website."
                target="_blank"
                rel="noopener noreferrer"
                className="bkm-btn bkm-btn-ghost"
              >
                WhatsApp Us
              </a>
              <a href="tel:0244783099" className="bkm-btn bkm-btn-ghost">
Call Us
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Never render on server, never render when closed
  if (!mounted || !isOpen) return null;
  // Always portal directly to document.body — bypasses ALL stacking contexts
  return createPortal(modalContent, document.body);
}
