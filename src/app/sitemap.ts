import type { MetadataRoute } from 'next';
import { posts, slugify } from '@/content/blog';

export const dynamic = 'force-static';

const base = 'https://www.smic360.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/our-team',
    '/solutions',
    '/solutions/procurement',
    '/solutions/real-estate/oleagas-nest',
    '/solutions/marketing/branding-works',
    '/solutions/marketing/corporate-branding',
    '/solutions/marketing/digital-marketing',
    '/solutions/marketing/digital-work',
    '/solutions/marketing/media-buying',
    '/solutions/marketing/print-management',
    '/solutions/marketing/website-development',
    '/portfolio',
    '/blog',
    '/contact',
    '/faq',
    '/privacy',
    '/cookies',
    '/terms',
    '/sdgs',
    '/christies-homestay',
    '/the-phoenix-enclave',
    '/phoenix-enclave',
    '/phoenix-enclave/units',
    '/coming-soon',
    ...posts.map((p) => `/blog/${slugify(p.title)}`),
  ];

  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));
}
