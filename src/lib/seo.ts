import type { Metadata } from 'next';

export const SITE_URL = 'https://www.smic360.com';
export const SITE_NAME = 'SMIC360 Limited';

export type SocialImage = {
  url: string;
  width?: number;
  height?: number;
  alt: string;
};

export const DEFAULT_OG_IMAGE: SocialImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'SMIC360 Limited — Building Foundations. Branding Futures. Connecting Markets.',
};

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: SocialImage;
  type?: 'website' | 'article';
  noindex?: boolean;
};

export function pageMeta({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  noindex = false,
}: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const meta: Metadata = {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_GH',
      type,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
  if (noindex) {
    meta.robots = { index: false, follow: true };
  }
  return meta;
}
