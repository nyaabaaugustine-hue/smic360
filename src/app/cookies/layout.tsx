import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Cookie Policy',
  description: 'How SMIC360 uses cookies and local storage, and how you can manage or withdraw consent.',
  path: '/cookies/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
