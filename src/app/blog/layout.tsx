import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Blog & Insights',
  description: 'Expert insights on marketing, real estate investment, and procurement in Ghana. Actionable strategies from the SMIC360 team.',
  path: '/blog/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
