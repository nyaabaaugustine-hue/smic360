import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Privacy Policy',
  description: 'SMIC360 privacy policy. How we collect, use, and protect your personal data.',
  path: '/privacy/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
