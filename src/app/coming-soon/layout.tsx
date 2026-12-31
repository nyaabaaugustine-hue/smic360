import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Coming Soon',
  description: 'SMIC360 is launching something new. Stay tuned.',
  openGraph: {
    title: 'Coming Soon | SMIC360 Limited',
    description: 'SMIC360 is launching something new. Stay tuned.',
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
