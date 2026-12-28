import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Christie's Homestay",
  description: 'Luxury furnished apartments on Spintex Road, Accra. 3 bedrooms, up to 6 guests, from $120 per night.',
  openGraph: {
    title: "Christie's Homestay | SMIC360 Limited",
    description: 'Luxury furnished apartments on Spintex Road, Accra. 3 bedrooms, up to 6 guests, from $120 per night.',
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
