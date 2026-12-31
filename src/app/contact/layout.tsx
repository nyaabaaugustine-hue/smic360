import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with SMIC360 Limited. Office at 1st Floor, Verostina House, Opp. DSTV Office, Comm. 18, Off Spintex Road, Accra.',
  openGraph: {
    title: 'Contact Us | SMIC360 Limited',
    description: 'Get in touch with SMIC360 Limited. Office at 1st Floor, Verostina House, Opp. DSTV Office, Comm. 18, Off Spintex Road, Accra.',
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
