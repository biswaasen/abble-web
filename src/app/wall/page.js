import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'The wall',
  description: 'Say 100,000 words with abble and get a month free, then again at 500,000 and 1,000,000. Add your name to the wall if you like.',
  path: '/wall',
});

const TIERS = [1000000, 500000, 100000];

async function names() {
  try {
    const response = await fetch(`${SITE.api}/wall`, { next: { revalidate: 300 } });
    const rows = response.ok ? await response.json() : [];
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}

export default async function Wall() {
  const rows = await names();
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'The wall', path: '/wall' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">the <em>wall</em>.</h1>
          <p className="ss">say 100,000 words with abble and get a month free. add your name if you like.</p>
        </div>
      </section>
      <section className="clusters">
        <div className="medium">
          {TIERS.map((tier) => {
            const list = rows.filter((r) => r?.tier === tier && typeof r.name === 'string');
            return (
              <div key={tier} className="cluster">
                <h2 className="cluster-head">{tier.toLocaleString('en-US')} words</h2>
                {list.length ? (
                  <ul className="names">
                    {list.map((r, i) => <li key={i}>{r.name}</li>)}
                  </ul>
                ) : (
                  <p className="none">no one yet.</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
