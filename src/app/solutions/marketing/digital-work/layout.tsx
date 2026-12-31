import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Campaign Execution',
  description: 'End-to-end campaign execution and digital production by SMIC360.',
  openGraph: {
    title: 'Campaign Execution | SMIC360 Limited',
    description: 'End-to-end campaign execution and digital production by SMIC360.',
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
