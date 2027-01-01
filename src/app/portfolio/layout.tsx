import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Portfolio',
  description: 'Explore the SMIC360 portfolio of completed projects across marketing, real estate development, and procurement in Ghana.',
  path: '/portfolio/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
