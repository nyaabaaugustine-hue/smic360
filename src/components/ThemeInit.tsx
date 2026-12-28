'use client';
import React, { useEffect } from 'react';

export default function ThemeInit() {
  useEffect(() => {
    const theme = localStorage.getItem('smic-theme');
    if (theme === 'light' || theme === 'dark') {
      if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
      else document.documentElement.removeAttribute('data-theme');
      return;
    }
    // Respect system preference when no stored choice
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, []);
  return null;
}
