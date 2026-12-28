'use client';

import React, { useRef, useEffect } from 'react';

interface NavDropdownProps {
  label: string;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  navLinkStyle: React.CSSProperties;
  children: React.ReactNode;
}

export default function NavDropdown({ label, isOpen, onOpen, onClose, navLinkStyle, children }: NavDropdownProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLElement[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerId = 'dd-trigger-' + label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const panelId = 'dd-panel-' + label.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const clearTimer = () => { if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; } };
  const open = () => { clearTimer(); onOpen(); };
  const close = (returnFocus = false) => {
    clearTimer();
    if (returnFocus && panelRef.current?.contains(document.activeElement)) {
      triggerRef.current?.focus();
    }
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => {
      itemsRef.current = Array.from(panelRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
      itemsRef.current[0]?.focus();
    }, 0);
    return () => clearTimeout(t);
  }, [isOpen]);

  const onTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      open();
    }
  };
  const onPanelKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const items = itemsRef.current;
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[idx < 0 ? 0 : (idx + 1) % items.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); items[idx < 0 ? items.length - 1 : (idx - 1 + items.length) % items.length].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); close(true); }
  };
  const onBlur = (e: React.FocusEvent<HTMLLIElement>) => {
    const next = e.relatedTarget as Node | null;
    if (!next || !e.currentTarget.contains(next)) close();
  };

  return (
    <li data-dropdown-root style={{ position: 'relative' }} onBlur={onBlur} onMouseEnter={open} onMouseLeave={() => { clearTimer(); timerRef.current = setTimeout(() => close(), 150); }}>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={panelId}
        style={{ ...navLinkStyle, display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', fontFamily: navLinkStyle.fontFamily }}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={onTriggerKeyDown}
      >
        {label}
        <span style={{ fontSize: 9, opacity: 0.6, transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} aria-hidden="true">▼</span>
      </button>
      <div
        ref={panelRef}
        id={panelId}
        role="menu"
        aria-labelledby={triggerId}
        tabIndex={-1}
        onKeyDown={onPanelKeyDown}
        onMouseEnter={clearTimer}
        onMouseLeave={() => { clearTimer(); timerRef.current = setTimeout(() => close(), 150); }}
        style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          minWidth: 200,
          paddingTop: 8,
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? 'translateY(0)' : 'translateY(-8px)',
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: 'opacity 0.22s ease, transform 0.22s ease',
          zIndex: 300,
        }}
      >
        {children}
      </div>
    </li>
  );
}
