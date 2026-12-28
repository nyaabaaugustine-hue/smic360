import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog & Insights',
  description: 'Expert insights on marketing, real estate investment, and procurement in Ghana. Actionable strategies from the SMIC360 team.',
  openGraph: {
    title: 'Blog & Insights | SMIC360 Limited',
    description: 'Expert insights on marketing, real estate investment, and procurement in Ghana. Actionable strategies from the SMIC360 team.',
    images: [
      {
        url: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777107241/cropped-SMIC-01-180x180_pffxe7.jpg',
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
