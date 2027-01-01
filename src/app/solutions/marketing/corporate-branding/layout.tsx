import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Corporate Branding',
  description: 'Corporate identity, visual systems, and brand guidelines for Ghanaian businesses.',
  path: '/solutions/marketing/corporate-branding/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
