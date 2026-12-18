import { notFound } from 'next/navigation';
import Article from '@/components/blog/article';
import { CLUSTERS, getAll, getOne, pathOf } from '@/lib/content';
import { ogImage } from '@/lib/og';
import { pageMeta } from '@/lib/seo';

export const paramsFor = (kind) => async () => (await getAll(kind)).map((p) => ({ slug: p.slug }));

export const metadataFor = (kind) =>
  async function generateMetadata({ params }) {
    const post = await getOne(kind, (await params).slug);
    if (!post) return {};
    const meta = pageMeta({ title: post.seoTitle || post.title, description: post.description, path: pathOf(post), type: 'article' });
    meta.openGraph.publishedTime = post.date;
    meta.openGraph.modifiedTime = post.updated || post.date;
    return meta;
  };

export const pageFor = (kind) =>
  async function Post({ params }) {
    const post = await getOne(kind, (await params).slug);
    if (!post) notFound();
    return <Article post={post} />;
  };

export const imageFor = (kind) =>
  async function Image({ params }) {
    const post = await getOne(kind, (await params).slug);
    const kicker = kind === 'vs' ? 'Comparison' : CLUSTERS[post?.cluster] || 'Blog';
    return ogImage({ kicker, title: post?.title || 'The abble blog', cluster: post?.cluster });
  };
