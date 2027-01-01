import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Print Management',
  description: 'Print production, management, and distribution services by SMIC360.',
  path: '/solutions/marketing/print-management/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
