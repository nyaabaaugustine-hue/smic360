'use client';
import React from 'react';
import dynamic from 'next/dynamic';

// Load the modal code only when a visitor opens it.
const BookingModalInner = dynamic(() => import('./BookingModalInner'), { ssr: false });

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  if (!isOpen) return null;
  return <BookingModalInner isOpen={isOpen} onClose={onClose} />;
}
