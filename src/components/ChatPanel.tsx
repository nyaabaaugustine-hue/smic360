'use client';
import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Load the chat panel and floating buttons after the page is idle,
// so they do not delay the first screen.
const ChatPanelInner = dynamic(() => import('./ChatPanelInner'), { ssr: false });

interface ChatPanelProps {
  hideFloatingButtons?: boolean;
}

export default function ChatPanel({ hideFloatingButtons = false }: ChatPanelProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 2000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setReady(true), 600);
    return () => clearTimeout(t);
  }, []);

  if (!ready) return null;
  return <ChatPanelInner hideFloatingButtons={hideFloatingButtons} />;
}
