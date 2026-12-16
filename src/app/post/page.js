import Copy from '@/components/ui/copy';
import XMark from '@/components/ui/xmark';
import { now } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

const STANDARD = {
  url: 'https://x.com/intent/post?url=https%3A%2F%2Fabble.si&via=ogbiswa',
  views: 999,
  example: "I've been using abble by @ogbiswa on my Mac: hold fn, talk, and it types anywhere. abble.si",
  rules: ['The post is public, mentions abble and stays up.', 'One per person and per X account.'],
};

const kind = (value) => (Array.isArray(value) ? value.length > 0 && value.every((v) => typeof v === 'string') && 'list' : typeof value);
const calm = (text) => text.replace(/(^|[.!?]\s+)([A-Z])(?=[a-z])/g, (_, start, letter) => start + letter.toLowerCase());

async function offer() {
  try {
    const response = await fetch(`${SITE.api}/offer`, { next: { revalidate: 300 } });
    const data = response.ok ? await response.json() : {};
    return Object.fromEntries(Object.entries(STANDARD).map(([key, value]) => [key, kind(data?.[key]) === kind(value) ? data[key] : value]));
  } catch {
    return STANDARD;
  }
}

export const metadata = pageMeta({
  title: 'Get abble for $0: Post About It on X',
  description: 'Post about abble on X. At 999 views, abble is yours for life. Bought it already? You get 100% back.',
  path: '/post',
});

export default async function Post() {
  const { url, views, example, rules } = await offer();
  const count = views.toLocaleString('en-US');
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Get abble for $0', path: '/post' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">abble for <s><span className="sr">was </span>{now()}</s> <em>$0</em>.</h1>
          <p className="ss">post about abble on X. at {count} views, it’s yours for life.</p>
        </div>
      </section>

      <section className="claim">
        <div className="narrow">
          <figure className="tweet">
            <div className="tweet-head">
              <img src="/people/you.png" alt="" width="44" height="44" />
              <p><b>you</b><span>your post on X</span></p>
              <XMark size={18} />
            </div>
            <p className="tweet-text">{example}</p>
            <div className="tweet-foot">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V12M10 20V5M15 20V9M20 20V14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
              <b>{count}</b> views
              <span className="tweet-goal">= $0</span>
            </div>
          </figure>
          <div className="claim-go">
            <a className="gbtn" href={url} target="_blank" rel="noopener noreferrer">
              <XMark size={17} />post on X
            </a>
            <Copy text={example} />
          </div>

          <div className="ends2">
            <div>
              <b>$0</b>
              <p>not bought yet? abble is yours for life.</p>
            </div>
            <div>
              <b>100%</b>
              <p>bought already? you get it all back.</p>
            </div>
          </div>

          <p className="note">
            at {count} views, email the link to your post to <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('My abble post')}`}>{SITE.email}</a> from the email you sign in to abble with. we check it by hand, usually within a day. {rules.map(calm).join(' ')}
          </p>
        </div>
      </section>
    </div>
  );
}
