import { posts, slugify, getPostBySlug } from '@/content/blog';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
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
  if (!post) return { title: 'Article Not Found | SMIC360 Limited' };
  return {
    title: `${post.title} | SMIC360 Limited`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.img }],
      type: 'article',
    },
  };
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
