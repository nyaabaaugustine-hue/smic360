import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/index.css';
import '../styles/tailwind.css';
import Script from 'next/script';
import CookieBanner from '@/components/CookieBanner';
import LoaderWrapper from '@/components/LoaderWrapper';
import AnalyticsEvents from '@/components/AnalyticsEvents';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { LanguageProvider } from '@/context/LanguageContext';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: 'SMIC360 — Building Foundations. Branding Futures. Connecting Markets.',
    template: '%s | SMIC360 Limited',
  },
  description:
    'SMIC360 Limited: A world-class multi-sector company delivering Strategic Marketing & Advertising, Real Estate Development (Phoenix Enclave), and Precision Procurement. Headquartered in Accra, Ghana — serving businesses globally.',
  keywords: [
    'SMIC360',
    'marketing agency',
    'real estate development',
    'procurement services',
    'Phoenix Enclave Accra',
    'branding agency',
    'corporate branding',
    'media buying',
    'advertising agency Ghana',
    'global business solutions',
  ],
  authors: [{ name: 'SMIC360 Limited', url: 'https://www.smic360.com' }],
  creator: 'SMIC360 Limited',
  publisher: 'SMIC360 Limited',
  metadataBase: new URL('https://www.smic360.com'),
  robots: { index: true, follow: true },
  icons: {
    icon: [
      {
        url: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg',
        type: 'image/jpeg',
      },
    ],
    apple: [
      {
        url: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg',
      },
    ],
  },
  openGraph: {
    title: 'SMIC360 — Building Foundations. Branding Futures.',
    description: "Ghana's leading partner for Strategic Marketing, Real Estate, and Procurement.",
    url: 'https://www.smic360.com',
    siteName: 'SMIC360 Limited',
    images: [
      {
        url: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg',
        width: 1200,
        height: 630,
        alt: 'SMIC360 Limited — Ghana Business Solutions',
      },
    ],
    locale: 'en_GH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SMIC360 — Building Foundations. Branding Futures.',
    description: "Ghana's leading partner for Strategic Marketing, Real Estate, and Procurement.",
    images: ['https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SMIC360 Limited',
  url: 'https://www.smic360.com',
  logo: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg',
  description:
    'A world-class multi-sector company delivering Strategic Marketing, Real Estate, and Procurement solutions globally.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1st Floor, Verostina House, Opp. DSTV Office, Community 18, Off Spintex Road',
    addressLocality: 'Accra',
    addressCountry: 'GH',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+233244783099',
    contactType: 'customer service',
    availableLanguage: 'English',
  },
  sameAs: [
    'https://web.facebook.com/smic360limited',
    'https://www.instagram.com/explore/locations/1015916517/smic360-limited/',
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: `
          (function() {
            document.documentElement.setAttribute('data-theme', 'light');
            try { localStorage.setItem('smic-theme', 'light'); } catch (e) {}
          })();
        `}} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@500;600&family=IBM+Plex+Mono:wght@600&family=Inter:wght@400;500;600&family=Lora:ital,wght@0,600;1,600&family=Oswald:wght@500;600;700&family=Outfit:wght@400;500;600;700&display=swap"
        />
        <link
          id="smic-fonts"
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@500;600&family=IBM+Plex+Mono:wght@600&family=Inter:wght@400;500;600&family=Lora:ital,wght@0,600;1,600&family=Oswald:wght@500;600;700&family=Outfit:wght@400;500;600;700&display=swap"
          media="print"
          suppressHydrationWarning
        />
        <script dangerouslySetInnerHTML={{__html: `
          (function(){
            var l = document.getElementById('smic-fonts');
            if (!l) return;
            function on(){ l.media = 'all'; }
            if (l.sheet) on(); else { l.addEventListener('load', on, { once: true }); setTimeout(on, 3000); }
          })();
        `}} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

      </head>
      <body suppressHydrationWarning>
        <style dangerouslySetInnerHTML={{__html: `
          body { background: #040e1d; }
          .page-root { opacity: 0; transition: opacity 0.3s; }
          body.smic-loaded .page-root { opacity: 1; }
          [data-theme="light"] { --bg-primary: #f5f7fa; --bg-secondary: #ffffff; --text-primary: #1a1a2e; --text-secondary: #4a4a6a; }
        `}} />
        <LanguageProvider>
          <LoaderWrapper />
          <div className="page-root">{children}</div>
          <CookieBanner />
          <AnalyticsEvents />
          <WhatsAppFloat />
        </LanguageProvider>
        <script dangerouslySetInnerHTML={{__html: `
          (function() {
            function reveal() { document.body.classList.add('smic-loaded'); }
            if (document.readyState === 'loading') {
              document.addEventListener('DOMContentLoaded', reveal, { once: true });
            } else {
              reveal();
            }
          })();
        `}} />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
            `}</Script>
          </>
        )}
      </body>
    </html>
  );
}
