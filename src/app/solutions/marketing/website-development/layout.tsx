import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Website Development',
  description: 'Custom website design and development for businesses in Ghana and West Africa.',
  openGraph: {
    title: 'Website Development | SMIC360 Limited',
    description: 'Custom website design and development for businesses in Ghana and West Africa.',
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
