'use client';
import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { submitForm } from '@/lib/forms';
import { trackLead } from '@/lib/analytics';
import { clImg } from '@/components/ui/cloudinary';

interface Message {
  text: string;
  type: 'bot' | 'user';
  time: string;
}

const WELCOME: Message = {
  text: "Akwaaba! I'm Abena, your SMIC360 AI Assistant.\n\nI can tell you about our **Marketing**, **Real Estate** (Phoenix Enclave), and **Procurement** services — or help you book a free consultation.\n\nHow can I help you today?",
  type: 'bot',
  time: 'Just now',
};

const QUICK_REPLIES = [
  { label: 'Marketing', msg: 'Tell me about your marketing and advertising services' },
  { label: 'Phoenix Enclave', msg: 'Tell me about Phoenix Enclave real estate project' },
  { label: 'Procurement', msg: 'Tell me about your procurement and supply services' },
  { label: 'Book a Call', msg: 'I would like to book a free consultation' },
];

interface ChatPanelProps {
  hideFloatingButtons?: boolean;
}

export default function ChatPanel({ hideFloatingButtons = false }: ChatPanelProps) {
  const [mounted, setMounted] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [scrollShow, setScrollShow] = useState(false);
  const [unread, setUnread] = useState(0);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [waModal, setWaModal] = useState(false);
  const [waPhone, setWaPhone] = useState('');
  const [waName, setWaName] = useState('');
  const [waStep, setWaStep] = useState<'form' | 'submitting' | 'done'>('form');
  const [waError, setWaError] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    if (document.readyState === 'complete') {
      setPageLoaded(true);
    } else {
      window.addEventListener('load', () => setPageLoaded(true), { once: true });
    }
    const onScroll = () => setScrollShow(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    const tease = setTimeout(() => {
      if (!chatOpen) setUnread(1);
    }, 8000);
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(tease);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!chatOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !waModal) setChatOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => inputRef.current?.focus(), 180);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [chatOpen, waModal]);

  // ── FIXED: use html overflow lock — same as BookingModal/TeamModal ──
  // Old code used document.body.style.overflow which conflicted with modals
  useEffect(() => {
    if (chatOpen) {
      setUnread(0);
      if (window.innerWidth < 640) {
        document.documentElement.style.overflow = 'hidden';
      }
    } else {
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [chatOpen]);

  const getTime = () => {
    const d = new Date();
    return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const addMsg = (text: string, type: 'bot' | 'user') =>
    setMessages((p) => [...p, { text, type, time: getTime() }]);

  const clearChat = () => setMessages([WELCOME]);

  const sendMsg = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setInputVal('');
    addMsg(trimmed, 'user');
    setIsTyping(true);
    try {
      const history = messages.map((m) => ({
        role: m.type === 'bot' ? 'assistant' : 'user',
        content: m.text,
      }));
      const isLocalhost = typeof window !== 'undefined' && window.location.hostname === 'localhost';
      const apiUrl = isLocalhost ? '/api/chat' : '/chat-api.php';
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...history, { role: 'user', content: trimmed }] }),
      });
      const data = await res.json();
      setIsTyping(false);
      addMsg(
        data.text ||
          "I'm having trouble right now. Please call us on 024 478 3099 or use WhatsApp.",
        'bot'
      );
    } catch {
      setIsTyping(false);
      addMsg(
        "I'm having trouble connecting. Please call 024 478 3099 or use WhatsApp.",
        'bot'
      );
    }
  };

  const handleWaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const saved = sessionStorage.getItem('smic_wa_phone');
    if (saved) {
      window.open(
        `https://wa.me/233244783099?text=Hi%20SMIC360!%20My%20number%20is%20${encodeURIComponent(saved)}`,
        '_blank'
      );
      return;
    }
    setWaStep('form');
    setWaError('');
    setWaModal(true);
    setTimeout(() => phoneRef.current?.focus(), 120);
  };

  const handleWaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const phone = waPhone.trim();
    const name = waName.trim();
    const cleaned = phone.replace(/\s|-/g, '');
    const valid = /^(\+233|0)[0-9]{9}$/.test(cleaned);
    if (!valid) {
      setWaError('Please enter a valid phone number (e.g. 024 478 3099)');
      return;
    }
    setWaStep('submitting');
    sessionStorage.setItem('smic_wa_phone', cleaned);
    try {
      await submitForm('whatsapp_lead', {
        name: name || 'Not provided',
        phone: cleaned,
        source: 'WhatsApp Button',
      });
      trackLead('whatsapp_lead');
    } catch {
      /* silent */
    }
    setWaStep('done');
    setTimeout(() => {
      setWaModal(false);
      setWaStep('form');
      const msg = name
        ? `Hi SMIC360! I'm ${encodeURIComponent(name)}. Please reach me on ${encodeURIComponent(cleaned)}.`
        : `Hi SMIC360! Please reach me on ${encodeURIComponent(cleaned)}.`;
      window.open(`https://wa.me/233244783099?text=${msg}`, '_blank');
    }, 1200);
  };

  const toggleTheme = () => {
    const curr = document.documentElement.getAttribute('data-theme');
    const next = curr === 'midnight' ? 'default' : 'midnight';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  const renderText = (text: string) => {
    return text.split('\n').map((line, i, arr) => {
      const parts = line
        .split(/\*\*(.*?)\*\*/g)
        .map((part, j) => (j % 2 === 1 ? <strong key={j}>{part}</strong> : part));
      return (
        <React.Fragment key={i}>
          {parts}
          {i < arr.length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  if (!mounted) return null;

  return createPortal(
    <>
      <style>{`
        /* ── SCROLL TO TOP ── */
        #s360-top {
          position: fixed; bottom: 28px; left: 22px; z-index: 9990;
          width: 44px; height: 44px; border-radius: 12px;
          background: #070303;
          color: #e2dccf; border: 1px solid rgba(226,220,207,0.25);
          box-shadow: 0 8px 24px rgba(7,3,3,0.3);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: opacity .3s, visibility .3s, transform .25s, background .25s, color .25s;
        }
        #s360-top:hover { background: #4ce0a7; color: #070303; transform: translateY(-3px); }

        /* ── WHATSAPP ──
           ROOT CAUSE FIX: removed wa-bob translateY animation (moved viewport)
           and capped wa-ring scale at 1.38 (was 1.55 → ring overflowed right
           edge of viewport on mobile, creating hidden horizontal scroll that
           destroyed page responsiveness on every screen < 640px).
        */
        #s360-wa {
          position: fixed; bottom: 24px; right: 22px; z-index: 9999;
          width: 56px; height: 56px; border-radius: 50%;
          background: #25D366;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 8px 24px rgba(7,3,3,0.25);
          cursor: pointer; text-decoration: none;
          border: 2px solid #fdfaf8;
          transition: transform .25s, box-shadow .25s;
        }
        #s360-wa:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 32px rgba(7,3,3,0.32);
        }
        #s360-wa svg { width: 28px; height: 28px; fill: #fff; flex-shrink: 0; }
        /* pulse ring — safe scale, stays within viewport */
        #s360-wa::before {
          content: ''; position: absolute; inset: -4px;
          border-radius: 50%; border: 2.5px solid rgba(37,211,102,0.4);
          animation: wa-ring 2.6s ease-out infinite;
          pointer-events: none;
        }
        @keyframes wa-ring {
          0%   { transform: scale(1);    opacity: .7; }
          100% { transform: scale(1.38); opacity: 0; }
        }
        /* tooltip */
        #s360-wa .wa-tip {
          position: absolute; right: calc(100% + 12px); top: 50%;
          transform: translateY(-50%) translateX(6px);
          background: #070303; color: #e2dccf;
          font-size: 11px; font-weight: 600; letter-spacing: 0.4px;
          white-space: nowrap; padding: 8px 13px;
          border-radius: 8px; pointer-events: none;
          opacity: 0; transition: all .22s;
          border: 1px solid rgba(226,220,207,0.15);
          font-family: 'IBM Plex Mono', monospace;
          box-shadow: 0 8px 24px rgba(7,3,3,0.25);
        }
        #s360-wa .wa-tip::after {
          content: ''; position: absolute; left: 100%; top: 50%;
          transform: translateY(-50%);
          border: 6px solid transparent;
          border-left-color: #070303;
        }
        #s360-wa:hover .wa-tip { opacity: 1; transform: translateY(-50%) translateX(0); }

        /* ── SECONDARY FABS ── */
        #s360-fabs {
          position: fixed; bottom: 94px; right: 22px; z-index: 9998;
          display: flex; flex-direction: column; gap: 10px; align-items: flex-end;
        }
        .s360-fab {
          width: 46px; height: 46px; border-radius: 50%;
          background: #070303; border: 1.5px solid rgba(226,220,207,0.3);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(7,3,3,0.3);
          transition: box-shadow .25s, border-color .25s, transform .25s;
          position: relative;
        }
        .s360-fab:hover {
          box-shadow: 0 10px 28px rgba(7,3,3,0.4);
          border-color: #4ce0a7;
          transform: translateY(-2px);
        }
        .s360-fab-img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
        .s360-tip {
          position: absolute; right: calc(100% + 10px); top: 50%;
          transform: translateY(-50%) translateX(5px);
          background: #070303; color: #e2dccf;
          font-size: 11px; font-weight: 600; letter-spacing: 0.4px;
          white-space: nowrap; padding: 7px 12px;
          border-radius: 8px; pointer-events: none;
          opacity: 0; transition: all .2s;
          font-family: 'IBM Plex Mono', monospace;
          border: 1px solid rgba(226,220,207,0.15);
          box-shadow: 0 4px 16px rgba(7,3,3,0.25);
        }
        .s360-tip::after {
          content: ''; position: absolute; left: 100%; top: 50%;
          transform: translateY(-50%);
          border: 5px solid transparent;
          border-left-color: #070303;
        }
        .s360-fab:hover .s360-tip { opacity: 1; transform: translateY(-50%) translateX(0); }
        .s360-fab-ai { animation: ai-glow 3s ease-in-out infinite; }
        @keyframes ai-glow {
          0%, 100% { box-shadow: 0 8px 22px rgba(7,3,3,0.3), 0 0 0 0   rgba(76,224,167,0.45); }
          50%       { box-shadow: 0 8px 22px rgba(7,3,3,0.3), 0 0 0 8px rgba(76,224,167,0);   }
        }
        .s360-badge {
          position: absolute; top: -4px; right: -4px;
          width: 18px; height: 18px; border-radius: 50%;
          background: #4ce0a7; color: #070303;
          font-size: 10px; font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          border: 2px solid #fdfaf8;
          animation: badge-pop .3s cubic-bezier(0.16,1,0.3,1) both;
        }
        @keyframes badge-pop { from { transform: scale(0); } to { transform: scale(1); } }

        /* ── CHAT PANEL ── */
        #s360-overlay {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.45);
          backdrop-filter: blur(3px);
          z-index: 9996;
        }
        #s360-chat {
          position: fixed; right: 22px; bottom: 94px; z-index: 9997;
          width: min(380px, calc(100vw - 44px));
          max-height: calc(100dvh - 140px);
          background: #fdfaf8; border-radius: 16px;
          border: 1px solid rgba(7,3,3,0.1);
          box-shadow: 0 28px 80px rgba(7,3,3,0.32);
          display: flex; flex-direction: column; overflow: hidden;
          animation: chatIn .32s cubic-bezier(0.16,1,0.3,1) both;
        }
        @keyframes chatIn {
          from { opacity: 0; transform: translateY(18px) scale(0.95); }
          to   { opacity: 1; transform: none; }
        }

        /* ── MOBILE OVERRIDES ──
           All fixes consolidated here at 640px breakpoint.
           Key fix: pulse ring disabled (::before display:none) and
           wa-bob animation disabled — these were the root cause.
        */
        @media (max-width: 640px) {
          /* Kill pulse ring entirely — was causing horizontal overflow */
          #s360-wa::before { display: none !important; }

          /* WhatsApp — compact, no translateY animation */
          #s360-wa {
            width: 50px !important; height: 50px !important;
            bottom: 14px !important; right: 14px !important;
            border-width: 2px !important;
            animation: none !important;
          }
          #s360-wa svg { width: 25px !important; height: 25px !important; }
          #s360-wa .wa-tip { display: none !important; }

          /* FABs — stacked directly above WA */
          #s360-fabs { bottom: 72px !important; right: 14px !important; gap: 7px !important; }
          .s360-fab  { width: 42px !important; height: 42px !important; animation: none !important; }
          .s360-tip  { display: none !important; }

          /* Scroll-to-top — bottom-left */
          #s360-top { bottom: 14px !important; left: 14px !important; width: 40px !important; height: 40px !important; }

          /* Chat panel — full-width bottom sheet */
          #s360-chat {
            left: 0 !important; right: 0 !important; bottom: 0 !important;
            width: 100% !important; max-width: 100% !important;
            border-radius: 16px 16px 0 0 !important;
            max-height: 82dvh !important;
            animation: chatInMob .3s cubic-bezier(0.16,1,0.3,1) both !important;
          }
          @keyframes chatInMob {
            from { opacity: 0; transform: translateY(60px); }
            to   { opacity: 1; transform: none; }
          }
        }

        /* ── CHAT HEADER ── */
        .cp-head {
          flex-shrink: 0;
          background: #070303;
          padding: 16px;
          display: flex; align-items: center; gap: 11px;
          border-radius: 16px 16px 0 0;
          position: relative;
        }
        .cp-head::after {
          content: ''; position: absolute; bottom: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #4ce0a7, rgba(76,224,167,0));
        }
        .cp-avatar {
          width: 38px; height: 38px; border-radius: 50%;
          overflow: hidden; border: 1.5px solid rgba(226,220,207,0.3);
          flex-shrink: 0; background: #fdfaf8;
        }
        .cp-avatar img { width: 100%; height: 100%; object-fit: contain; }
        .cp-info { flex: 1; min-width: 0; }
        .cp-info h4 {
          font-family: 'Lora', serif; font-size: 15px;
          font-weight: 600; color: #e2dccf; white-space: nowrap;
          overflow: hidden; text-overflow: ellipsis;
        }
        .cp-info p {
          font-family: 'Geist', sans-serif; font-size: 10px; font-weight: 600;
          letter-spacing: 0.8px; text-transform: uppercase;
          color: rgba(226,220,207,0.55); margin-top: 3px;
        }
        .cp-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #4ce0a7; flex-shrink: 0;
          animation: dot-pulse 2s infinite;
        }
        @keyframes dot-pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
        .cp-ctrl {
          background: rgba(226,220,207,0.08); border: 1px solid rgba(226,220,207,0.2);
          color: #e2dccf; width: 28px; height: 28px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: background .2s, color .2s, border-color .2s; flex-shrink: 0;
          font-size: 12px;
        }
        .cp-ctrl:hover { background: #4ce0a7; color: #070303; border-color: #4ce0a7; }
        .cp-msgs {
          flex: 1; overflow-y: auto; padding: 16px;
          display: flex; flex-direction: column; gap: 12px;
          scroll-behavior: smooth; background: #fdfaf8;
        }
        .cp-msgs::-webkit-scrollbar { width: 4px; }
        .cp-msgs::-webkit-scrollbar-thumb { background: rgba(7,3,3,0.15); border-radius: 2px; }
        .cp-msg {
          max-width: 88%; border-radius: 12px;
          padding: 11px 14px; font-size: 13.5px; line-height: 1.65;
          word-break: break-word;
        }
        .cp-msg.bot {
          background: #ffffff; color: #070303;
          border-bottom-left-radius: 4px; align-self: flex-start;
          border: 1px solid rgba(7,3,3,0.08);
        }
        .cp-msg.user {
          background: #070303;
          color: #e2dccf; font-weight: 500;
          border-bottom-right-radius: 4px; align-self: flex-end;
        }
        .cp-time {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 9.5px; opacity: .45; margin-top: 5px;
        }
        .cp-typing {
          display: flex; gap: 4px; align-items: center;
          padding: 11px 14px; background: #ffffff;
          border-radius: 12px; border-bottom-left-radius: 4px;
          width: fit-content; align-self: flex-start;
          border: 1px solid rgba(7,3,3,0.08);
        }
        .cp-typing span {
          width: 6px; height: 6px; border-radius: 50%;
          background: rgba(7,3,3,0.35);
          animation: typing .9s ease-in-out infinite;
        }
        .cp-typing span:nth-child(2) { animation-delay: .15s; }
        .cp-typing span:nth-child(3) { animation-delay: .30s; }
        @keyframes typing {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-7px); }
        }
        .cp-quick {
          flex-shrink: 0; padding: 0 16px 12px;
          display: flex; flex-wrap: wrap; gap: 6px;
          background: #fdfaf8;
        }
        .cp-qbtn {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10.5px; font-weight: 600; letter-spacing: 0.4px;
          padding: 7px 11px; border-radius: 4px;
          background: transparent; color: #070303;
          border: 1px solid rgba(7,3,3,0.2);
          cursor: pointer; transition: all .2s;
        }
        .cp-qbtn:hover { background: #070303; color: #4ce0a7; border-color: #070303; }
        .cp-input-row {
          flex-shrink: 0; padding: 12px 16px;
          border-top: 1px solid rgba(7,3,3,0.08);
          display: flex; gap: 8px; align-items: center;
          background: #fdfaf8;
        }
        .cp-input-row input {
          flex: 1; border: 1px solid rgba(7,3,3,0.2); border-radius: 8px;
          padding: 10px 13px; font-family: 'Inter', sans-serif;
          font-size: 13.5px; outline: none; transition: border-color .2s, box-shadow .2s;
          background: #ffffff; color: #070303;
          min-width: 0;
        }
        .cp-input-row input::placeholder { color: rgba(7,3,3,0.4); }
        .cp-input-row input:focus {
          border-color: #070303;
          box-shadow: 0 0 0 3px rgba(76,224,167,0.25);
        }
        .cp-send {
          width: 38px; height: 38px; border-radius: 8px;
          background: #070303;
          color: #4ce0a7; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: all .22s; flex-shrink: 0;
        }
        .cp-send:hover { background: #0e0b0a; transform: translateY(-1px); }
      `}</style>

      {/* ── WhatsApp (visible after page load) ── */}
      {pageLoaded && (
        <a
          id="s360-wa"
          href="https://wa.me/233244783099"
          onClick={handleWaClick}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <span className="wa-tip">Chat on WhatsApp</span>
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      )}

      {/* ── Scroll to top & Secondary FABs (hidden on homepage, show after load) ── */}
      {pageLoaded && !hideFloatingButtons && (
        <>
          <button
            id="s360-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            style={{
              opacity: scrollShow ? 1 : 0,
              visibility: scrollShow ? 'visible' : 'hidden',
              border: 'none',
            }}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </button>

          <div id="s360-fabs">
            <button
              className="s360-fab s360-fab-ai"
              onClick={() => setChatOpen((o) => !o)}
              aria-label="Chat with Abena, SMIC360 AI Receptionist"
              aria-expanded={chatOpen}
              style={{ border: 'none', padding: 0, overflow: 'hidden' }}
            >
              <span className="s360-tip">Chat with Abena</span>
              {unread > 0 && !chatOpen && <span className="s360-badge">{unread}</span>}
              <Image
                className="s360-fab-img"
                src={clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg', 112)}
                alt="Abena — SMIC360 AI Receptionist"
                width={56}
                height={56}
              />
            </button>
          </div>
        </>
      )}

      {/* ── Chat overlay ── */}
      {chatOpen && <div id="s360-overlay" onClick={() => setChatOpen(false)} aria-hidden="true" />}

      {/* ── Chat Panel ── */}
      {chatOpen && (
        <div
          id="s360-chat"
          role="dialog"
          aria-modal="true"
          aria-label="Chat with Abena, SMIC360 AI Receptionist"
        >
          <div className="cp-head">
            <div className="cp-avatar">
              <Image
                src={clImg('https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg', 112)}
                alt="Abena AI"
                width={44}
                height={44}
              />
            </div>
            <div className="cp-info">
              <h4>Abena · SMIC360 Receptionist</h4>
              <p>AI-powered · Replies instantly</p>
            </div>
            <span className="cp-dot" />
            <button
              className="cp-ctrl"
              onClick={clearChat}
              title="Clear chat"
              type="button"
              aria-label="Clear chat"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                width="12"
                height="12"
              >
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>
            <button
              className="cp-ctrl"
              onClick={() => setChatOpen(false)}
              title="Close"
              type="button"
              aria-label="Close chat"
              style={{ marginLeft: '4px' }}
            >
              ✕
            </button>
          </div>

          <div className="cp-msgs" role="log" aria-live="polite">
            {messages.map((msg, i) => (
              <div key={i} className={`cp-msg ${msg.type}`}>
                {renderText(msg.text)}
                <div className="cp-time">{msg.time}</div>
              </div>
            ))}
            {isTyping && (
              <div className="cp-typing" aria-label="Abena is typing">
                <span />
                <span />
                <span />
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="cp-quick" role="group" aria-label="Quick questions">
            {QUICK_REPLIES.map(({ label, msg }) => (
              <button key={label} type="button" className="cp-qbtn" onClick={() => sendMsg(msg)}>
                {label}
              </button>
            ))}
          </div>

          <div className="cp-input-row">
            <input
              ref={inputRef}
              type="text"
              placeholder="Ask Abena anything…"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') sendMsg(inputVal);
              }}
              aria-label="Type your message"
              autoComplete="off"
            />
            <button
              type="button"
              className="cp-send"
              onClick={() => sendMsg(inputVal)}
              aria-label="Send message"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                width="16"
                height="16"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* ── WhatsApp Lead Capture Modal ── */}
      {waModal && (
        <>
          <style>{`
            @keyframes waModalIn { from{opacity:0;transform:translateY(20px) scale(0.96);} to{opacity:1;transform:none;} }
            #wa-modal-overlay { position:fixed;inset:0;z-index:2147483647;background:rgba(7,3,3,0.82);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:20px; }
            #wa-modal { background:#fdfaf8;width:100%;max-width:420px;border-radius:16px;overflow:hidden;border:1px solid rgba(7,3,3,0.1);box-shadow:0 40px 100px rgba(7,3,3,0.45);animation:waModalIn 0.36s cubic-bezier(0.16,1,0.3,1) both; }
            #wa-modal-head { background:#070303;padding:28px 28px 24px;position:relative;overflow:hidden; }
            #wa-modal-head::after { content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#4ce0a7,rgba(76,224,167,0)); }
            .wam-close { position:absolute;top:14px;right:14px;background:rgba(226,220,207,0.08);border:1px solid rgba(226,220,207,0.2);color:#e2dccf;width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:13px;transition:background 0.2s,color 0.2s;font-family:inherit;z-index:2; }
            .wam-close:hover { background:#4ce0a7;color:#070303;border-color:#4ce0a7; }
            .wam-icon { width:54px;height:54px;border-radius:50%;background:rgba(76,224,167,0.1);display:flex;align-items:center;justify-content:center;margin-bottom:14px;position:relative;z-index:1;border:1px solid rgba(76,224,167,0.35); }
            .wam-icon svg { width:28px;height:28px;fill:#4ce0a7; }
            #wa-modal-head h3 { font-family:'Lora',serif;font-size:21px;font-weight:600;color:#e2dccf;margin:0 0 6px;position:relative;z-index:1; }
            #wa-modal-head p { font-size:13px;color:rgba(226,220,207,0.68);line-height:1.6;position:relative;z-index:1; }
            #wa-modal-body { padding:24px 28px 28px; }
            .wam-notice { background:rgba(76,224,167,0.08);border:1px solid rgba(76,224,167,0.28);border-radius:8px;padding:10px 14px;font-size:12px;color:#070303;line-height:1.6;margin-bottom:20px;display:flex;gap:8px;align-items:flex-start; }
            .wam-field { margin-bottom:14px; }
            .wam-label { display:block;font-family:'Geist',sans-serif;font-size:10.5px;font-weight:600;color:rgba(7,3,3,0.65);margin-bottom:6px;text-transform:uppercase;letter-spacing:1.1px; }
            .wam-label span { color:#b42318;margin-left:2px; }
            .wam-input { width:100%;padding:11px 14px;border:1px solid rgba(7,3,3,0.2);border-radius:8px;font-family:'Inter',sans-serif;font-size:14px;outline:none;transition:border-color 0.2s,box-shadow 0.2s;color:#070303;background:#ffffff;box-sizing:border-box; }
            .wam-input::placeholder { color:rgba(7,3,3,0.4); }
            .wam-input:focus { border-color:#070303;box-shadow:0 0 0 3px rgba(76,224,167,0.25); }
            .wam-error { font-size:12px;color:#b42318;margin-top:6px;display:flex;gap:5px;align-items:center; }
            .wam-submit { width:100%;padding:13px;background:#070303;color:#e2dccf;border:none;border-radius:8px;font-family:'IBM Plex Mono',monospace;font-weight:600;font-size:13px;letter-spacing:0.4px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:9px;transition:all 0.25s;margin-top:4px; }
            .wam-submit:hover:not(:disabled) { background:#0e0b0a;transform:translateY(-1px); }
            .wam-submit:disabled { opacity:0.7;cursor:not-allowed; }
            .wam-spinner { width:18px;height:18px;border-radius:50%;border:2px solid rgba(226,220,207,0.3);border-top-color:#4ce0a7;animation:wam-spin 0.7s linear infinite; }
            @keyframes wam-spin { to { transform:rotate(360deg); } }
            .wam-skip { display:block;text-align:center;font-size:12px;color:rgba(7,3,3,0.5);margin-top:14px;cursor:pointer;transition:color 0.2s;background:none;border:none;font-family:'Inter',sans-serif;width:100%; }
            .wam-skip:hover { color:#070303; }
            .wam-privacy { font-size:11px;color:rgba(7,3,3,0.45);text-align:center;margin-top:12px;line-height:1.6; }
          `}</style>
          <div
            id="wa-modal-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget) setWaModal(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-label="WhatsApp contact"
          >
            <div id="wa-modal">
              <div id="wa-modal-head">
                <button
                  type="button"
                  className="wam-close"
                  onClick={() => setWaModal(false)}
                  aria-label="Close"
                >
                  ✕
                </button>
                <div className="wam-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <h3>Connect on WhatsApp</h3>
                <p>Drop your number and we&apos;ll reach out — or chat with us right now.</p>
              </div>
              <div id="wa-modal-body">
                {waStep === 'done' ? (
                  <div style={{ textAlign: 'center', padding: '20px 0 8px' }}>
                    <div style={{ width: 56, height: 56, margin: '0 auto 14px', borderRadius: '50%', background: 'rgba(76,224,167,0.12)', border: '1px solid rgba(76,224,167,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#070303', fontSize: 26 }}>✓</div>
                    <p
                      style={{
                        fontFamily: "'Lora',serif",
                        fontSize: 19,
                        fontWeight: 600,
                        color: '#070303',
                      }}
                    >
                      Opening WhatsApp…
                    </p>
                    <p style={{ fontSize: 13, color: 'rgba(7,3,3,0.55)', marginTop: 6, fontFamily: "'Inter',sans-serif" }}>
                      We&apos;ve saved your number. We&apos;ll be in touch soon!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleWaSubmit} noValidate>
                    <div className="wam-notice">
                      <span>
                        Your number is used <strong>only</strong> to open WhatsApp and so our team
                        can follow up. We never share it.
                      </span>
                    </div>
                    <div className="wam-field">
                      <label className="wam-label" htmlFor="wam-name">
                        Your Name
                      </label>
                      <input
                        id="wam-name"
                        type="text"
                        className="wam-input"
                        placeholder="e.g. Kofi Mensah"
                        value={waName}
                        onChange={(e) => setWaName(e.target.value)}
                        autoComplete="name"
                        disabled={waStep === 'submitting'}
                      />
                    </div>
                    <div className="wam-field">
                      <label className="wam-label" htmlFor="wam-phone">
                        Phone Number <span>*</span>
                      </label>
                      <input
                        id="wam-phone"
                        ref={phoneRef}
                        type="tel"
                        className="wam-input"
                        placeholder="e.g. 024 478 3099"
                        value={waPhone}
                        onChange={(e) => {
                          setWaPhone(e.target.value);
                          setWaError('');
                        }}
                        autoComplete="tel"
                        inputMode="tel"
                        required
                        disabled={waStep === 'submitting'}
                      />
                      {waError && (
                        <div className="wam-error">
                          <span>⚠️</span> {waError}
                        </div>
                      )}
                    </div>
                    <button type="submit" className="wam-submit" disabled={waStep === 'submitting'}>
                      {waStep === 'submitting' ? (
                        <>
                          <span className="wam-spinner" /> Saving &amp; Opening…
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="#4ce0a7">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>{' '}
                          Chat on WhatsApp Now
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="wam-skip"
                      onClick={() => {
                        setWaModal(false);
                        window.open('https://wa.me/233244783099', '_blank');
                      }}
                    >
                      Skip &amp; open WhatsApp directly →
                    </button>
                    <p className="wam-privacy">
                      We use your number only to follow up on this enquiry. See our <a href="/privacy" style={{ textDecoration: 'underline', color: 'inherit' }}>Privacy Policy</a>.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>,
    document.body
  );
}
