import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Digital Marketing',
  description: 'Digital campaigns, social media, and online growth strategies for businesses in Ghana.',
  path: '/solutions/marketing/digital-marketing/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
