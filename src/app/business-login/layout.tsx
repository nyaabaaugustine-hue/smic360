import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Portal',
  description: 'SMIC360 client portal. Log in or register to access your account and project updates.',
  openGraph: {
    title: 'Client Portal | SMIC360 Limited',
    description: 'SMIC360 client portal. Log in or register to access your account and project updates.',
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
