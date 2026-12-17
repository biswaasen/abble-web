import Copy from '@/components/ui/copy';
import XMark from '@/components/ui/xmark';
import { BET, REWARD, reach } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

const STANDARD = {
  url: 'https://x.com/intent/post?url=https%3A%2F%2Fabble.si&via=ogbiswa',
  views: 1000,
  example: 'my mac notch now pings me when claude code needs me. abble.si by @ogbiswa',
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
  title: 'Bet $9 on Yourself: Post About abble on X',
  description: 'Pay $9 for abble and post about it on X. At 1k views, we refund all $9. Miss it and you still keep abble.',
  path: '/post',
});

export default async function Post() {
  const { url, views, example, rules } = await offer();
  const count = reach(views);
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Bet on yourself', path: '/post' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">bet <em>{BET}</em> on yourself.</h1>
          <p className="ss">post about abble on x. hit {count} views and we refund all {BET}.</p>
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
              <span className="tweet-goal">= {BET} back</span>
            </div>
          </figure>
          <div className="claim-go">
            <a className="gbtn" href={url} target="_blank" rel="noopener noreferrer">
              <XMark size={17} />post on X
            </a>
            <Copy text={example} />
          </div>
          <p className="note">attach a short screen recording of the notch pinging you. posts with a video get far more views.</p>

          <div className="ends2">
            <div>
              <b>{BET}</b>
              <p>hit {count} views and we refund all of it.</p>
            </div>
            <div>
              <b>yours</b>
              <p>miss it and you still keep abble, plus {REWARD}</p>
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
