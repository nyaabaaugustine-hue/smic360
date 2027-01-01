import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Branding Works',
  description: 'Strategic brand positioning, advisory, and identity work for businesses in Ghana and West Africa.',
  path: '/solutions/marketing/branding-works/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
