import PostCard from '@/components/blog/postcard';
import { getAll } from '@/lib/content';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'abble vs Other Dictation Apps: Fair Comparisons',
  description:
    'How abble compares with Wispr Flow, Superwhisper, VoiceInk, MacWhisper, Aqua Voice and Apple Dictation on price, privacy, offline use and features. Each page is dated and sourced.',
  path: '/vs',
});

export default async function Compare() {
  const posts = await getAll('vs');
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Compare', path: '/vs' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">abble, or something <em>else</em>?</h1>
          <p className="ss">fair, dated comparisons. each page says where the other app is better, too.</p>
        </div>
      </section>
      <section className="clusters">
        <div className="wrap">
          <div className="posts">
            {posts.map((p) => <PostCard key={p.key} p={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
