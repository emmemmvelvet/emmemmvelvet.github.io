import React from 'react';
import type { Metadata } from 'next';
import { BLOGS_DATA } from '@/data/blogs';
import BlogClientView from './BlogClientView';

export const metadata: Metadata = {
  title: 'The Textile & Design Journal | Emm Emm Velvet Panipat',
  description:
    'Practical guides to sofa fabrics, cover sizing, bedding, textile testing and private-label sourcing from Emm Emm Velvet in Panipat.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'The Textile & Design Journal | Emm Emm Velvet',
    description:
      'Choose fabrics, review samples and prepare a private-label home textile brief with practical guides from Emm Emm Velvet.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Emm Emm Velvet Journal',
      },
    ],
  },
};

export default function BlogPage() {
  const cards = BLOGS_DATA.map(({ slug, title, excerpt, author, category, tags, image, imageAlt, date, readTime }) => ({
    slug, title, excerpt, author, category, tags, image, imageAlt, date, readTime,
  }));
  return <BlogClientView posts={cards} />;
}
