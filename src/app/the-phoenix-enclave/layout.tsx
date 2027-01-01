import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'The Phoenix Enclave',
  description: 'Premium gated community on Spintex Road, Accra. Phase I: 24 units from GH₵850,000.',
  path: '/the-phoenix-enclave/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
