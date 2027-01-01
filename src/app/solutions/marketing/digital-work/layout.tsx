import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Digital Work',
  description: 'End-to-end campaign execution and digital production by SMIC360.',
  path: '/solutions/marketing/digital-work/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
