import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Our SDGs',
  description: 'How SMIC360 contributes to the United Nations Sustainable Development Goals through our work and operations.',
  path: '/sdgs/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
