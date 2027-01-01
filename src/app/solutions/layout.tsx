import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Solutions',
  description: 'Integrated marketing, real estate development, and procurement solutions tailored for businesses in Ghana and West Africa.',
  path: '/solutions/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
