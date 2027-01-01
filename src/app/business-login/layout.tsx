import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Client Portal',
  description: 'SMIC360 client portal. Log in or register to access your account and project updates.',
  path: '/business-login/',
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
