import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Available Units',
  description: 'Browse available units at The Phoenix Enclave in Accra. See 3 and 4 bedroom homes, with prices and availability updated regularly.',
  path: '/phoenix-enclave/units/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
