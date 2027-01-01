import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'FAQ',
  description: 'Frequently asked questions about SMIC360 services in marketing, real estate, and procurement.',
  path: '/faq/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
