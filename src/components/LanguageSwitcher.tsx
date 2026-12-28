'use client';
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

type Lang = { code: 'en' | 'fr' | 'es' | 'de'; label: string; name: string };

const languages: Lang[] = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'de', label: 'DE', name: 'Deutsch' },
];

function Flag({ code }: { code: Lang['code'] }) {
  const w = 18;
  const h = 12;
  if (code === 'en') {
    // Union Jack (simplified)
    return (
      <svg width={w} height={h} viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="8" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4" />
        <rect x="24" width="12" height="40" fill="#fff" />
        <rect y="14" width="60" height="12" fill="#fff" />
        <rect x="26" width="8" height="40" fill="#C8102E" />
        <rect y="16" width="60" height="8" fill="#C8102E" />
      </svg>
    );
  }
  if (code === 'fr') {
    return (
      <svg width={w} height={h} viewBox="0 0 3 2" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="1" height="2" x="0" fill="#002395" />
        <rect width="1" height="2" x="1" fill="#fff" />
        <rect width="1" height="2" x="2" fill="#ED2939" />
      </svg>
    );
  }
  if (code === 'es') {
    return (
      <svg width={w} height={h} viewBox="0 0 3 2" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="3" height="2" fill="#AA151B" />
        <rect width="3" height="1" y="0.5" fill="#F1BF00" />
      </svg>
    );
  }
  // de
  return (
    <svg width={w} height={h} viewBox="0 0 3 2" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="3" height="0.667" y="0" fill="#000" />
      <rect width="3" height="0.667" y="0.667" fill="#DD0000" />
      <rect width="3" height="0.667" y="1.333" fill="#FFCE00" />
    </svg>
  );
}

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = React.useState(false);
  const [isDark, setIsDark] = React.useState(true);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const read = () => setIsDark(document.documentElement.getAttribute('data-theme') !== 'light');
    read();
    const obs = new MutationObserver(read);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const current = languages.find((l) => l.code === language) ?? languages[0];

  const panelBg = isDark ? 'rgba(14,11,10,0.92)' : 'rgba(253,250,248,0.96)';
  const border = isDark ? 'rgba(226,220,207,0.12)' : 'rgba(7,3,3,0.1)';
  const text = isDark ? '#e2dccf' : '#070303';
  const muted = isDark ? 'rgba(226,220,207,0.6)' : 'rgba(7,3,3,0.6)';

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.name}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: isDark ? 'rgba(226,220,207,0.06)' : 'rgba(7,3,3,0.05)',
          color: text,
          border: `1px solid ${border}`,
          borderRadius: '999px',
          padding: '6px 12px 6px 10px',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.6px',
          cursor: 'pointer',
          fontFamily: "'Geist', sans-serif",
          transition: 'border-color 0.2s, background 0.2s',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <Flag code={current.code} />
        <span>{current.label}</span>
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ opacity: 0.6, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
          <path d="M1 2.5L4 5.5L7 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Select language"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            minWidth: '168px',
            background: panelBg,
            border: `1px solid ${border}`,
            borderRadius: '12px',
            padding: '6px',
            boxShadow: isDark ? '0 12px 40px rgba(0,0,0,0.5)' : '0 12px 40px rgba(7,3,3,0.15)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            zIndex: 300,
            animation: 'langFade 0.18s ease',
          }}
        >
          {languages.map((lang) => {
            const active = lang.code === language;
            return (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLanguage(lang.code);
                  setOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  width: '100%',
                  background: active ? (isDark ? 'rgba(76,224,167,0.12)' : 'rgba(7,3,3,0.06)') : 'transparent',
                  color: active ? (isDark ? '#4ce0a7' : '#070303') : text,
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px 10px',
                  fontSize: '12px',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                  fontFamily: "'Geist', sans-serif",
                  textAlign: 'left',
                  transition: 'background 0.15s',
                }}
              >
                <Flag code={lang.code} />
                <span style={{ flex: 1 }}>{lang.name}</span>
                <span style={{ fontSize: '10px', color: muted, fontWeight: 600 }}>{lang.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <style>{`
        @keyframes langFade {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
