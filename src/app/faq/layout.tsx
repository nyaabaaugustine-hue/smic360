import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about SMIC360 services in marketing, real estate, and procurement.',
  openGraph: {
    title: 'FAQ | SMIC360 Limited',
    description: 'Frequently asked questions about SMIC360 services in marketing, real estate, and procurement.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SMIC360 Limited',
      },
    ],
    siteName: 'SMIC360 Limited',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
