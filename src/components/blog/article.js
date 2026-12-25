import Link from 'next/link';
import AppleMark from '@/components/ui/applemark';
import Faq from '@/components/ui/faq';
import Banner from '@/components/blog/banner';
import Scene from '@/components/ui/scene';
import PostCard from '@/components/blog/postcard';
import Priceline from '@/components/ui/priceline';
import { CLUSTERS, getAll, niceDate, pathOf } from '@/lib/content';
import { JsonLd, breadcrumbJsonLd } from '@/lib/seo';
import { SITE } from '@/lib/site';

export default async function Article({ post }) {
  const path = pathOf(post);
  const section = post.kind === 'vs' ? { name: 'Compare', path: '/vs' } : { name: 'Blog', path: '/blog' };
  const updated = post.updated || post.date;
  const all = [...(await getAll('blog')), ...(await getAll('vs'))].filter((p) => p.key !== post.key);
  const related = [...all.filter((p) => p.cluster === post.cluster), ...all.filter((p) => p.cluster !== post.cluster)].slice(0, 3);

  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: `${SITE.url}${path}`,
    mainEntityOfPage: `${SITE.url}${path}`,
    datePublished: post.date,
    dateModified: updated,
    image: `${SITE.url}${path}/opengraph-image`,
    keywords: post.keyword,
    inLanguage: 'en',
    author: { '@type': 'Person', name: SITE.founder, url: SITE.url },
    publisher: { '@id': `${SITE.url}/#organization` },
  };

  return (
    <article className="article">
      <JsonLd data={article} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, section, { name: post.title, path }])} />
      <header className="head article-head air">
        <div className="narrow">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">home</Link>
          <span aria-hidden="true">/</span>
          <Link href={section.path}>{section.name.toLowerCase()}</Link>
          {post.kind !== 'vs' && CLUSTERS[post.cluster] && (
            <>
              <span aria-hidden="true">/</span>
              <Link href={`/blog#${post.cluster}`}>{CLUSTERS[post.cluster].toLowerCase()}</Link>
            </>
          )}
        </nav>
        <h1>{post.title}</h1>
        <p className="dek">{post.description}</p>
        <div className="byline">
          <img src="/mascot96.png" alt="" width="28" height="28" />
          <span>
            {SITE.founder} · <time dateTime={updated}>{niceDate(updated)}</time> · {post.readingMinutes} min read
          </span>
        </div>
        </div>
        <Scene name="field" eager />
      </header>

      <div className="wrap article-banner">
        <Banner post={post} />
      </div>

      <div className="article-body">
        <div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

          {post.faqs?.length > 0 && (
            <section className="post-faq">
              <h2>questions</h2>
              <Faq items={post.faqs} />
            </section>
          )}

          <aside className="callout">
            <img src="/mascot.png" alt="" width="64" height="64" />
            <div>
              <h3>talk to <em>Claude Code</em>. type less everywhere else.</h3>
              <p>abble pings you in the notch when your agent needs you. answer with a click, or hold fn and talk.</p>
              <div className="callout-go">
                <a href="/#install" className="gbtn sm"><AppleMark size={15} />install abble<span className="go" aria-hidden="true">→</span></a>
                <span className="needs"><Priceline /> {SITE.needs}.</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <div className="wrap related">
          <h2 className="sh sh-s">read <em>next</em>.</h2>
          <div className="posts">
            {related.map((p) => <PostCard key={p.key} p={p} />)}
          </div>
        </div>
      )}
    </article>
  );
}
