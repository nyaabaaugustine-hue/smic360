'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/BookingModal';
import ChatPanel from '@/components/ChatPanel';
import ScrollReveal from '@/components/ScrollReveal';

const WF = { black: '#070303', dark: '#0e0b0a', cream: '#e2dccf', paper: '#fdfaf8', sand: '#eae5e1', white: '#ffffff', green: '#4ce0a7' };

const units = [
  { id: 'A1', type: '3 Bedroom', price: 'GH₵850,000', status: 'Sold', sqm: 180 },
  { id: 'A2', type: '3 Bedroom', price: 'GH₵850,000', status: 'Sold', sqm: 180 },
  { id: 'A3', type: '4 Bedroom', price: 'GH₵1,050,000', status: 'Available', sqm: 220 },
  { id: 'A4', type: '4 Bedroom', price: 'GH₵1,050,000', status: 'Reserved', sqm: 220 },
  { id: 'B1', type: '3 Bedroom', price: 'GH₵875,000', status: 'Available', sqm: 190 },
  { id: 'B2', type: '3 Bedroom', price: 'GH₵875,000', status: 'Sold', sqm: 190 },
  { id: 'B3', type: '4 Bedroom', price: 'GH₵1,100,000', status: 'Available', sqm: 230 },
  { id: 'B4', type: '4 Bedroom', price: 'GH₵1,100,000', status: 'Reserved', sqm: 230 },
];

export default function UnitsPage() {
  const [bookOpen, setBookOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? units : units.filter((u) => u.status === filter);

  return (
    <div className="wf-page">
      <ScrollReveal />
      <Navbar onBookClick={() => setBookOpen(true)} />
      <BookingModal isOpen={bookOpen} onClose={() => setBookOpen(false)} />

      <section className="wf-hero">
        <div className="wf-container">
          <span className="wf-label" style={{ color: WF.green, display: 'block', marginBottom: '1.5rem' }}>Phase II Inventory</span>
          <h1>Available <em style={{ fontStyle: 'italic', color: WF.cream }}>Units</em></h1>
          <p>Browse available homes in The Phoenix Enclave. Prices and availability updated regularly.</p>
        </div>
      </section>

      <section className="wf-section" style={{ background: WF.paper }}>
        <div className="wf-container">
          <div style={{ display: 'flex', gap: 10, marginBottom: 32, flexWrap: 'wrap' }}>
            {['All', 'Available', 'Reserved', 'Sold'].map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.4px', padding: '8px 16px', borderRadius: 40, border: `2px solid ${filter === f ? 'transparent' : 'rgba(7,3,3,0.12)'}`, background: filter === f ? WF.black : 'transparent', color: filter === f ? WF.cream : WF.black, cursor: 'pointer' }}>
                {f}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {filtered.map((u) => (
              <div key={u.id} style={{ background: WF.white, borderRadius: 8, padding: 24, border: '1px solid rgba(7,3,3,0.08)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 12, fontWeight: 700, color: WF.green }}>Unit {u.id}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20, background: u.status === 'Available' ? 'rgba(76,224,167,0.15)' : u.status === 'Reserved' ? 'rgba(255,193,7,0.15)' : 'rgba(7,3,3,0.08)', color: u.status === 'Available' ? WF.green : u.status === 'Reserved' ? '#b8860b' : 'rgba(7,3,3,0.55)' }}>{u.status}</span>
                </div>
                <h3 style={{ fontFamily: "'Lora', serif", fontSize: 20, fontWeight: 600, color: WF.black, marginBottom: 8 }}>{u.type}</h3>
                <p style={{ fontSize: 13, color: 'rgba(7,3,3,0.55)', marginBottom: 4 }}>{u.sqm} sqm</p>
                <p style={{ fontSize: 18, fontWeight: 700, color: WF.black, marginBottom: 16 }}>{u.price}</p>
                <button onClick={() => setBookOpen(true)} disabled={u.status !== 'Available'} style={{ width: '100%', fontFamily: "'IBM Plex Mono', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.4px', padding: '10px 16px', background: u.status === 'Available' ? WF.black : 'rgba(7,3,3,0.15)', color: u.status === 'Available' ? WF.cream : 'rgba(7,3,3,0.4)', border: 'none', borderRadius: 4, cursor: u.status === 'Available' ? 'pointer' : 'not-allowed' }}>
                  {u.status === 'Available' ? 'Enquire Now' : u.status}
                </button>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/the-phoenix-enclave" style={{ color: WF.green, fontWeight: 600, textDecoration: 'none' }}>← Back to The Phoenix Enclave</Link>
          </div>
        </div>
      </section>

      <Footer onBookClick={() => setBookOpen(true)} />
      <ChatPanel />
    </div>
  );
}
