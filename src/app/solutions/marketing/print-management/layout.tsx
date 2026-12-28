import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Print Management',
  description: 'Print production, management, and distribution services by SMIC360.',
  openGraph: {
    title: 'Print Management | SMIC360 Limited',
    description: 'Print production, management, and distribution services by SMIC360.',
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
