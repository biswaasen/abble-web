import Link from 'next/link';
import Featured from '@/components/blog/featured';
import PostCard from '@/components/blog/postcard';
import { CLUSTERS, getAll } from '@/lib/content';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'The abble Blog: Dictation, Speech to Text and Voice on Mac',
  description:
    'Guides to dictation and speech to text on a Mac, fair comparisons of Wispr Flow, Superwhisper and other apps, talking to your AI agents, and our silent speech research.',
  path: '/blog',
});

export default async function Blog() {
  const posts = [...(await getAll('blog')), ...(await getAll('vs'))];
  const featured = posts.find((p) => p.featured) || posts[0];
  const groups = Object.entries(CLUSTERS)
    .map(([key, name]) => ({ key, name, posts: posts.filter((p) => p.cluster === key && p !== featured) }))
    .filter((g) => g.posts.length);

  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">the abble <em>blog</em>.</h1>
          <p className="ss">guides to talking to your mac, fair app comparisons, and our research on quiet speech.</p>
          <nav className="topics" aria-label="Topics">
            {groups.map((g) => (
              <Link key={g.key} href={`#${g.key}`}>
                {g.name}<span>{g.posts.length + (featured?.cluster === g.key ? 1 : 0)}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {featured && (
        <section className="wrap">
          <Featured p={featured} />
        </section>
      )}

      <section className="clusters">
        <div className="wrap">
          {groups.map((g) => (
            <div key={g.key} id={g.key} className="cluster">
              <h2 className="cluster-head">{g.name}</h2>
              <div className="posts">
                {g.posts.map((p) => <PostCard key={p.key} p={p} />)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
