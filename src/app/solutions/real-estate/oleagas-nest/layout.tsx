import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: "Oleaga's Nest",
  description: "Fully furnished serviced apartment in Tseado, Accra, managed by SMIC360 Limited. Available for short and extended stays.",
  path: '/solutions/real-estate/oleagas-nest/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
