'use client';
import React, { useEffect } from 'react';

export default function ThemeInit() {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    try { localStorage.setItem('smic-theme', 'light'); } catch (e) {}
  }, []);
  return null;
}
