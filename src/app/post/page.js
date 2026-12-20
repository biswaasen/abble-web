import Link from 'next/link';
import Copy from '@/components/ui/copy';
import XMark from '@/components/ui/xmark';
import { pricing, reach } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

const INTENT = 'https://x.com/intent/post?url=https%3A%2F%2Fabble.si&via=ogbiswa';
const EXAMPLE = 'my mac notch now pings me when claude code needs me. abble.si by @ogbiswa';
const MAIL = `mailto:${SITE.email}?subject=${encodeURIComponent('my abble post')}&body=${encodeURIComponent('my post on x: ')}`;

export async function generateMetadata() {
  const { price } = await pricing();
  return pageMeta({
    title: `Post About abble on X, Get Your ${price} Back`,
    description: `Buy abble at the ${price} price, post about it on X with a short screen recording, and when the post hits ${reach()} views, get your ${price} back.`,
    path: '/post',
  });
}

export default async function Post() {
  const { price, deal } = await pricing();
  const count = reach();
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Refund on X', path: '/post' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">post about abble. get your <em>{price}</em> back.</h1>
          <p className="ss">for the {price} price{deal && `, once the launch price ends ${deal.short}`}.</p>
        </div>
      </section>

      <section className="claim">
        <div className="narrow">
          <ol className="bet-steps">
            <li>
              <span>1</span>
              <b>buy abble for {price}</b>
              <Link href="/download" className="gbtn sm">buy abble</Link>
              <p className="needs">{SITE.needs}</p>
            </li>
            <li>
              <span>2</span>
              <b>post on x</b>
              <p>with a short screen recording of the notch.</p>
            </li>
            <li>
              <span>3</span>
              <b>hit {count} views</b>
              <p><a href={MAIL}>then email us the link</a>.</p>
            </li>
          </ol>

          <figure className="tweet">
            <div className="tweet-head">
              <img src="/people/you.png" alt="" width="44" height="44" />
              <p><b>you</b><span>your post on X</span></p>
              <XMark size={18} />
            </div>
            <p className="tweet-text">{EXAMPLE}</p>
            <div className="tweet-foot">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V12M10 20V5M15 20V9M20 20V14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
              <b>{count}</b> views
              <span className="tweet-goal">= {price} back</span>
            </div>
          </figure>
          <div className="claim-go">
            <a className="gbtn" href={INTENT} target="_blank" rel="noopener noreferrer">
              <XMark size={17} />post on X
            </a>
            <Copy text={EXAMPLE} />
          </div>

          <div className="mail-box" id="email">
            <h2>email us your post link</h2>
            <p>at {count} views, send it to {SITE.email} from the email you sign in to abble with. we check it by hand, usually within a day.</p>
            <a className="gbtn" href={MAIL}>email {SITE.email}</a>
          </div>
          <p className="note">public post, mentions abble, stays up. one per person. for the {price} price only.</p>
        </div>
      </section>
    </div>
  );
}
