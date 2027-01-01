import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Contact Us',
  description: 'Get in touch with SMIC360 Limited. Office at 1st Floor, Verostina House, Opp. DSTV Office, Comm. 18, Off Spintex Road, Accra.',
  path: '/contact/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
