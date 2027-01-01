import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: "Christie's Homestay",
  description: 'Luxury furnished apartments on Spintex Road, Accra. 3 bedrooms, up to 6 guests, from $120 per night.',
  path: '/christies-homestay/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
