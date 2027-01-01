import { posts, slugify, getPostBySlug } from '@/content/blog';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import BlogArticle from './BlogArticle';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: slugify(p.title) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return {
      title: { absolute: 'Article Not Found | SMIC360 Limited' },
      robots: { index: false, follow: true },
    };
  }
  return pageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${slug}/`,
    image: { url: post.img, alt: post.title },
    type: 'article',
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  return <BlogArticle post={post} allPosts={posts} />;
}
