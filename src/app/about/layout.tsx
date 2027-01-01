import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'About Us',
  description: 'Learn about the SMIC360 story, team and mission. Building foundations, branding futures, and connecting markets across Ghana and West Africa.',
  path: '/about/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
