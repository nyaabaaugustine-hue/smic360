'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Counter } from './Counter';
import { clImg } from './ui/cloudinary';

interface HeroSlide {
  bg: string;
  live: string;
  title: string;
  titleEm: string;
  desc: string;
  btn1: string;
  btn2: string;
  cardImg: string;
  cardTitle: string;
  cardDesc: string;
  cardTags: string[];
}

const slides: HeroSlide[] = [
  {
    bg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=75',
    live: 'Advertising & Marketing',
    title: 'We Create Campaigns',
    titleEm: 'That Get Results.',
    desc: 'From brand strategy to media buying, OOH, radio, and digital — we build full-funnel advertising that drives real, measurable outcomes for Ghanaian businesses.',
    btn1: 'Free Strategy Session',
    btn2: 'Book A Consultation',
    cardImg:
      'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777110562/A-Guide-to-Media-Buying-Definition-Importance-Impact-and-Benefits-scaled-copy_uidwzc.jpg',
    cardTitle: 'Advertising & Marketing',
    cardDesc: 'Brand strategy, media buying, OOH, radio, print and digital — all under one roof.',
    cardTags: ['Media Buying', 'OOH', 'Radio', 'Brand Strategy'],
  },
  {
    bg: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777111208/WhatsApp-Image-2025-08-18-at-14.16.35_e93040d9l_gwfnmu.jpg',
    live: 'The Phoenix Enclave',
    title: 'Building',
    titleEm: 'Foundations.',
    desc: 'Discover modern gated communities and commercial developments designed for the future of Ghana. Quality and excellence in every brick.',
    btn1: 'View Properties',
    btn2: 'Inquire Now',
    cardImg: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=75',
    cardTitle: 'Real Estate & Hospitality',
    cardDesc: 'Modern architecture and premium finishes for the Ghanaian market.',
    cardTags: ['Property', 'Investment'],
  },
  {
    bg: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777106950/Foxcooling-website-cover_p5grjz.jpg',
    live: 'Precision Supply',
    title: 'Connecting',
    titleEm: 'Markets.',
    desc: 'Tailor-made procurement solutions designed to give you maximum value for money. We source and supply with precision, engineered for your growth.',
    btn1: 'Supply Services',
    btn2: 'Get a Quote',
    cardImg:
      'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777106950/ec234641a21a9e03c50b708351c53603_vl5piv.jpg',
    cardTitle: 'Procurement & Supply',
    cardDesc: 'End-to-end supply chain management and expert vendor negotiation.',
    cardTags: ['Logistics', 'Sourcing'],
  },
];

interface HeroProps {
  onBookClick: () => void;
}

export default function HeroSlider({ onBookClick }: HeroProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [preloadNext, setPreloadNext] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Wait before loading the next slide so the first slide stays fast on mobile.
  useEffect(() => {
    setPreloadNext(false);
    const t = setTimeout(() => setPreloadNext(true), 2500);
    return () => clearTimeout(t);
  }, [activeIdx]);

  const jumpTo = (n: number) => setActiveIdx(n);

  return (
    <section className="hero">
      <div className="hero-slides">
        {slides.map((slide, i) => {
          const nextIdx = (activeIdx + 1) % slides.length;
          const showAssets = i === activeIdx || (i === nextIdx && preloadNext);
          return (
          <div key={i} className={`hero-slide${activeIdx === i ? ' active' : ''}`}>
            <div className="hero-slide-bg">
              {showAssets && (
                <Image
                  src={clImg(slide.bg, 1200)}
                  alt=""
                  fill
                  sizes="100vw"
                  priority={i === 0}
                  style={{ objectFit: 'cover' }}
                />
              )}
            </div>
            <div className="hero-grid"></div>
            <div className="hero-glow"></div>
            <div className="hero-content">
              <div className="hero-left">
                <div className="hero-live">
                  <div className="hero-live-dot"></div>
                  {slide.live}
                </div>
                <h1 className="hero-title">
                  {slide.title}
                  <br />
                  <em>{slide.titleEm}</em>
                </h1>
                <p className="hero-p">{slide.desc}</p>
                <div className="hero-btns">
                  <a href="/solutions" className="btn btn-primary">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"></path>
                    </svg>
                    {slide.btn1}
                  </a>
                  <button onClick={onBookClick} className="btn btn-outline-white">
                    {slide.btn2}
                  </button>
                </div>
                {i === 0 && (
                  <div className="hero-stats">
                    <div className="hero-stat">
                      <div className="hero-stat-num">
                        <Counter target={150} />
                        <span>+</span>
                      </div>
                      <div className="hero-stat-label">Projects Delivered</div>
                      <div className="hero-stat-sub">Across all three divisions</div>
                    </div>
                    <div className="hero-stat">
                      <div className="hero-stat-num">
                        <Counter target={80} />
                        <span>+</span>
                      </div>
                      <div className="hero-stat-label">Happy Clients</div>
                      <div className="hero-stat-sub">Across Ghana &amp; West Africa</div>
                    </div>
                    <div className="hero-stat">
                      <div className="hero-stat-num">
                        <Counter target={20} />
                      </div>
                      <div className="hero-stat-label">Years of Excellence</div>
                      <div className="hero-stat-sub">Established in Accra</div>
                    </div>
                    <div className="hero-stat">
                      <div className="hero-stat-num">
                        <Counter target={3} />
                      </div>
                      <div className="hero-stat-label">Core Services</div>
                      <div className="hero-stat-sub">
                        Marketing &middot; Real Estate &middot; Procurement
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="hero-card">
                {showAssets && (
                  <Image
                    className="hero-card-img"
                    src={clImg(slide.cardImg, 600)}
                    alt={slide.cardTitle}
                    width={600}
                    height={400}
                  />
                )}
                <div className="hero-card-body">
                  <h3>{slide.cardTitle}</h3>
                  <p>{slide.cardDesc}</p>
                  <div className="hero-card-tags">
                    {slide.cardTags.map((tag, j) => (
                      <span key={j} className="hero-tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
      <div className="hero-dots">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`hero-dot${activeIdx === i ? ' active' : ''}`}
            onClick={() => jumpTo(i)}
          ></div>
        ))}
      </div>
    </section>
  );
}
