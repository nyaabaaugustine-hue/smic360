import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Terms of Service',
  description: 'SMIC360 terms of service for the use of our website and services.',
  path: '/terms/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
