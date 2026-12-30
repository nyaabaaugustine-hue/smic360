'use client';
import React, { useState, useEffect } from 'react';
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

  useEffect(() => {
    setMounted(true);
  }, []);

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

  // ESC to close
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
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
          onClose();
        }, 5000);
      } else {
        setError('Could not send your request. Please try again or call 024 478 3099.');
      }
    } catch (error) {
      console.error('Form submit error:', error);
      setError('Could not send your request. Check your connection and try again.');
    }
    setLoading(false);
  };

  const handleClose = () => onClose();

  const services = [
    { icon: '📣', label: 'Marketing', value: 'Advertising & Marketing' },
    { icon: '🏡', label: 'Real Estate', value: 'Real Estate Development' },
    { icon: '📦', label: 'Procurement', value: 'Procurement & Supply' },
  ];

  const modalContent = (
          <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bm-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(4,14,29,0.88)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        zIndex: 2147483647,
        padding: '48px 16px 24px',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        overflowY: 'auto',
      }}
    >
      <style>{`
        .bm-wrap {
          background: #fff;
          width: 90%;
          max-width: 540px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: 20px;
          position: relative;
          box-shadow: 0 32px 80px rgba(4,14,29,0.45);
          animation: bmIn 0.38s cubic-bezier(0.16,1,0.3,1) both;
          border-top: 4px solid #FFC107;
          margin: auto;
          -webkit-overflow-scrolling: touch;
        }
        @keyframes bmIn { from{opacity:0;transform:translateY(30px) scale(0.94);} to{opacity:1;transform:none;} }
        .bm-header {
          background: linear-gradient(135deg, #040e1d 0%, #0b2d56 55%, #1261c0 100%);
          padding: 28px 36px 24px;
          position: relative;
          overflow: hidden;
        }
        .bm-header::before {
          content: '';
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(0,180,216,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,180,216,0.06) 1px, transparent 1px);
          background-size: 28px 28px;
          pointer-events: none;
        }
        .bm-header::after {
          content: '';
          position: absolute; bottom: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #FFC107, #00b4d8, #FFC107);
        }
        .bm-title {
          font-family: 'Oswald', sans-serif;
          font-size: 26px; font-weight: 700; color: #fff;
          position: relative; z-index: 1;
        }
        .bm-sub {
          color: rgba(255,255,255,0.52);
          font-size: 13px; margin-top: 4px;
          position: relative; z-index: 1;
        }
        .bm-close {
          position: absolute; top: 14px; right: 14px;
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.2);
          color: #fff;
          width: 36px; height: 36px;
          border-radius: 50%; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; z-index: 2;
          transition: all 0.25s;
        }
        .bm-close:hover { background: rgba(220,38,38,0.7); transform: rotate(90deg); }
        .bm-body { padding: 28px 36px; }
        .bm-services {
          display: grid; grid-template-columns: repeat(3,1fr);
          gap: 10px; margin-bottom: 22px;
        }
        .bm-svc {
          border: 2px solid #dce8f7;
          border-radius: 12px;
          padding: 14px 8px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s;
          background: #f6f8fd;
          user-select: none;
        }
        .bm-svc:hover { border-color: #D4A017; background: #FFF9E6; }
        .bm-svc.selected { border-color: #FFC107; background: #FFF9E6; box-shadow: 0 0 0 3px rgba(255,193,7,0.2); }
        .bm-svc-icon { font-size: 24px; display: block; margin-bottom: 6px; }
        .bm-svc-label { font-size: 12px; font-weight: 700; color: #5a7186; }
        .bm-svc.selected .bm-svc-label { color: #D4A017; }
        .bm-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 14px; }
        .bm-group { display: flex; flex-direction: column; gap: 5px; margin-bottom: 14px; }
        .bm-group label {
          font-size: 12px; font-weight: 700;
          color: #071628; letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        .bm-group input, .bm-group select, .bm-group textarea {
          padding: 11px 15px;
          border-radius: 10px;
          border: 1.5px solid #dce8f7;
          font-family: 'Outfit', sans-serif;
          font-size: 14px; color: #0f1e30;
          background: #fcfdff;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          width: 100%;
          box-sizing: border-box;
        }
        .bm-group input:focus, .bm-group select:focus, .bm-group textarea:focus {
          border-color: #FFC107;
          box-shadow: 0 0 0 3px rgba(255,193,7,0.15);
          background: #fff;
        }
        .bm-group textarea { resize: none; height: 88px; }
        .bm-submit {
          width: 100%; padding: 14px;
          background: linear-gradient(135deg, #FFC107, #D4A017);
          color: #071628; font-family: 'Outfit', sans-serif;
          font-size: 15px; font-weight: 700;
          border: none; border-radius: 12px;
          cursor: pointer; display: flex; align-items: center;
          justify-content: center; gap: 8px;
          transition: all 0.24s;
          box-shadow: 0 4px 18px rgba(255,193,7,0.35);
          margin-top: 6px;
        }
        .bm-submit:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(255,193,7,0.5); }
        .bm-submit:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }
        .bm-secure { text-align: center; margin-top: 12px; font-size: 12px; color: #5a7186; }
        .bm-success { text-align: center; padding: 52px 36px; }
        .bm-success-icon {
          width: 72px; height: 72px;
          background: linear-gradient(135deg, #16a34a, #15803d);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 20px;
          box-shadow: 0 8px 28px rgba(22,163,74,0.3);
          font-size: 30px; color: #fff;
        }
        .bm-success h3 { font-family: 'Oswald', sans-serif; font-size: 28px; color: #071628; margin-bottom: 10px; }
        .bm-success p { color: #5a7186; font-size: 14.5px; line-height: 1.7; max-width: 320px; margin: 0 auto; }
        .bm-success-btns { display: flex; gap: 10px; justify-content: center; margin-top: 24px; }
        @media (max-width: 540px) {
          .bm-header, .bm-body { padding-left: 20px; padding-right: 20px; }
          .bm-row { grid-template-columns: 1fr; }
          .bm-services { grid-template-columns: 1fr 1fr; }
        }
        @keyframes spin { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }
      `}</style>

      <div className="bm-wrap">
        {!submitted ? (
          <>
            <div className="bm-header">
              <button className="bm-close" onClick={handleClose} type="button" aria-label="Close">
                ✕
              </button>
              <div className="bm-title" id="bm-title">Request A Consultation</div>
              <div className="bm-sub">
                This is a request, not a confirmed booking. We check availability and reply within 2 business hours.
              </div>
            </div>
            <div className="bm-body">
              <form onSubmit={handleSubmit}>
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
                <div style={{ marginBottom: '6px' }}>
                  <label
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#071628',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '10px',
                    }}
                  >
                    What can we help you with? *
                  </label>
                  <div className="bm-services">
                    {services.map((s) => (
                      <div
                        key={s.value}
                        className={`bm-svc${selectedService === s.value ? ' selected' : ''}`}
                        onClick={() => setSelectedService(s.value)}
                      >
                        <span className="bm-svc-icon">{s.icon}</span>
                        <span className="bm-svc-label">{s.label}</span>
                      </div>
                    ))}
                  </div>
                  {!selectedService && (
                    <p style={{ fontSize: '11px', color: '#9ca3af', marginBottom: '8px' }}>
                      Please select a service above
                    </p>
                  )}
                </div>
                <div className="bm-row">
                  <div className="bm-group">
                    <label>Full Name *</label>
                    <input type="text" name="name" placeholder="Your full name" required autoComplete="name" />
                  </div>
                  <div className="bm-group">
                    <label>Email Address *</label>
                    <input type="email" name="email" placeholder="your@email.com" required autoComplete="email" inputMode="email" />
                  </div>
                </div>
                <div className="bm-row">
                  <div className="bm-group">
                    <label>Phone Number</label>
                    <input type="tel" name="phone" placeholder="024 XXX XXXX" autoComplete="tel" inputMode="tel" />
                  </div>
                  <div className="bm-group">
                    <label>Company / Organisation</label>
                    <input type="text" name="company" placeholder="Your company name" autoComplete="organization" />
                  </div>
                </div>
                <div className="bm-group">
                  <label>Requested Date *</label>
                  <input
                    type="date"
                    name="requested_date"
                    min={todayStr}
                    value={preferredDate}
                    onChange={(e) => {
                      setPreferredDate(e.target.value);
                      setPreferredTime('');
                    }}
                    required
                  />
                  {holidayError && (
                    <p style={{ fontSize: '11px', color: '#b91c1c', marginTop: '4px' }}>{holidayError}</p>
                  )}
                </div>
                <div className="bm-group">
                  <label>Requested Time Slot (Monday to Saturday, 8:00 AM – 4:00 PM) *</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {TIME_SLOTS.map((slot) => {
                      const taken = isSlotTaken(preferredDate, slot.value);
                      const active = preferredTime === slot.value;
                      return (
                        <button
                          key={slot.value}
                          type="button"
                          disabled={taken}
                          onClick={() => setPreferredTime(slot.value)}
                          aria-pressed={active}
                          title={taken ? 'Already requested from this browser' : undefined}
                          style={{
                            padding: '9px 12px',
                            borderRadius: '10px',
                            border: active ? '2px solid #FFC107' : '1.5px solid #dce8f7',
                            background: taken ? '#f1f2f4' : active ? '#FFF9E6' : '#fcfdff',
                            color: taken ? '#9ca3af' : active ? '#D4A017' : '#0f1e30',
                            fontWeight: 700,
                            fontSize: '12px',
                            cursor: taken ? 'not-allowed' : 'pointer',
                            textDecoration: taken ? 'line-through' : 'none',
                          }}
                        >
                          {slot.label}
                        </button>
                      );
                    })}
                  </div>
                  {dateTakenSlots.length > 0 && (
                    <p style={{ fontSize: '11px', color: '#5a7186', marginTop: '4px' }}>
                      Struck-out slots were already requested from this browser. Pick another slot.
                    </p>
                  )}
                </div>
                <div className="bm-group">
                  <label>Message</label>
                  <textarea
                    name="message"
                    placeholder="Tell us briefly about your project or need..."
                  />
                </div>
                {error && (
                  <p
                    role="alert"
                    style={{
                      fontSize: '12px',
                      color: '#b91c1c',
                      background: '#fef2f2',
                      border: '1px solid #fecaca',
                      borderRadius: '10px',
                      padding: '9px 12px',
                      marginBottom: '10px',
                    }}
                  >
                    {error}
                  </p>
                )}
                <p style={{ fontSize: '11px', color: '#5a7186', marginBottom: '10px' }}>
                  Your slot is a request only. We will confirm availability by email. A slot is not held until we confirm it.
                </p>
                <button
                  type="submit"
                  className="bm-submit"
                  disabled={
                    loading ||
                    !selectedService ||
                    !preferredDate ||
                    !preferredTime ||
                    !!holidayError ||
                    isSlotTaken(preferredDate, preferredTime)
                  }
                >
                  {loading ? (
                    <>
                      <span
                        style={{
                          display: 'inline-block',
                          width: 16,
                          height: 16,
                          border: '2px solid rgba(7,22,40,0.3)',
                          borderTopColor: '#071628',
                          borderRadius: '50%',
                          animation: 'spin 0.7s linear infinite',
                        }}
                      />
                      Sending…
                    </>
                  ) : (
                    'Submit Request →'
                  )}
                </button>
                <p className="bm-secure">
                  🔒 We use your details only to process this request. See our <a href="/privacy" style={{ color: 'inherit', textDecoration: 'underline' }}>Privacy Policy</a>.
                </p>
              </form>
            </div>
          </>
        ) : (
          <div className="bm-success">
            <div className="bm-success-icon">✓</div>
            <h3>Request Sent!</h3>
            <p>
              Your slot request{requestedSlotLabel ? ` for ${requestedSlotLabel}` : ''} was sent to SMIC360.
              This is a request, not a confirmed booking. We will confirm availability by email within 2 business hours.
            </p>
            <div className="bm-success-btns">
              <button
                onClick={handleClose}
                style={{
                  padding: '11px 24px',
                  background: 'linear-gradient(135deg,#FFC107,#D4A017)',
                  color: '#071628',
                  fontWeight: 700,
                  border: 'none',
                  borderRadius: 10,
                  cursor: 'pointer',
                  fontFamily: 'Outfit,sans-serif',
                }}
              >
                Close
              </button>
              <a
                href="https://wa.me/233203361155?text=Hi%20SMIC360%2C%20I%20just%20submitted%20an%20enquiry%20via%20your%20website."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '11px 24px',
                  border: '1.5px solid #D4A017',
                  color: '#D4A017',
                  fontWeight: 700,
                  borderRadius: 10,
                  fontFamily: 'Outfit,sans-serif',
                  display: 'inline-flex',
                  alignItems: 'center',
                  textDecoration: 'none',
                }}
              >
                WhatsApp Us
              </a>
              <a
                href="tel:0244783099"
                style={{
                  padding: '11px 24px',
                  border: '1.5px solid #D4A017',
                  color: '#D4A017',
                  fontWeight: 700,
                  borderRadius: 10,
                  fontFamily: 'Outfit,sans-serif',
                  display: 'inline-flex',
                  alignItems: 'center',
                  textDecoration: 'none',
                }}
              >
                Call Us Now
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
