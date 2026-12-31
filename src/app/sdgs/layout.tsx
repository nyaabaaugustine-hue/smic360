import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our SDGs',
  description: 'How SMIC360 contributes to the United Nations Sustainable Development Goals through our work and operations.',
  openGraph: {
    title: 'Our SDGs | SMIC360 Limited',
    description: 'How SMIC360 contributes to the United Nations Sustainable Development Goals through our work and operations.',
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
