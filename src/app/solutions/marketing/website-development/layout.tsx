import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Website Development',
  description: 'Custom website design and development for businesses in Ghana and West Africa.',
  path: '/solutions/marketing/website-development/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
