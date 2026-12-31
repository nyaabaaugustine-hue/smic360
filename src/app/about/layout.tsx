import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about SMIC360 story, team, and mission. Building foundations, branding futures, and connecting markets across Ghana and West Africa.',
  openGraph: {
    title: 'About Us | SMIC360 Limited',
    description: 'Learn about SMIC360 story, team, and mission. Building foundations, branding futures, and connecting markets across Ghana and West Africa.',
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
