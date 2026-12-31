import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'Integrated marketing, real estate development, and procurement solutions tailored for businesses in Ghana and West Africa.',
  openGraph: {
    title: 'Solutions | SMIC360 Limited',
    description: 'Integrated marketing, real estate development, and procurement solutions tailored for businesses in Ghana and West Africa.',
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
