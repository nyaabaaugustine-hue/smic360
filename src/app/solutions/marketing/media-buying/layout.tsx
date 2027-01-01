import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Media Buying',
  description: 'Media buying, planning, and production services across TV, radio, OOH, and digital in Ghana.',
  path: '/solutions/marketing/media-buying/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
