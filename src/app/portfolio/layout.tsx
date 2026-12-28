import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Explore SMIC360 portfolio of completed projects across marketing, real estate development, and procurement in Ghana.',
  openGraph: {
    title: 'Portfolio | SMIC360 Limited',
    description: 'Explore SMIC360 portfolio of completed projects across marketing, real estate development, and procurement in Ghana.',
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
