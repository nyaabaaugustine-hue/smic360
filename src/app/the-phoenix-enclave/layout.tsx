import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Phoenix Enclave',
  description: 'Premium gated community on Spintex Road, Accra. Phase I: 24 units from GH₵850,000.',
  openGraph: {
    title: 'The Phoenix Enclave | SMIC360 Limited',
    description: 'Premium gated community on Spintex Road, Accra. Phase I: 24 units from GH₵850,000.',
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
