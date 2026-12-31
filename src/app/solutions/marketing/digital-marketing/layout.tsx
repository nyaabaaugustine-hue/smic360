import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Digital Marketing',
  description: 'Digital campaigns, social media, and online growth strategies for businesses in Ghana.',
  openGraph: {
    title: 'Digital Marketing | SMIC360 Limited',
    description: 'Digital campaigns, social media, and online growth strategies for businesses in Ghana.',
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
