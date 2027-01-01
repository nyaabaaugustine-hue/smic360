import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Marketing Solutions',
  description: 'Advertising, branding, campaign execution, media production, print, and web development services by SMIC360.',
  path: '/solutions/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
