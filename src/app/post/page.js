import Link from 'next/link';
import Copy from '@/components/ui/copy';
import Paste from '@/components/ui/paste';
import XMark from '@/components/ui/xmark';
import { BET, REWARD, reach } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

const INTENT = 'https://x.com/intent/post?url=https%3A%2F%2Fabble.si&via=ogbiswa';
const EXAMPLE = 'my mac notch now pings me when claude code needs me. abble.si by @ogbiswa';

export const metadata = pageMeta({
  title: 'Bet $9 on Yourself: Post About abble on X',
  description: 'Pay $9 for abble and post about it on X. At 1k views, we refund all $9. Miss it and you still keep abble.',
  path: '/post',
});

export default function Post() {
  const count = reach();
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
          <ol className="bet-steps">
            <li>
              <span>1</span>
              <b>take the bet, {BET}</b>
              <Link href="/download" className="gbtn sm">take the bet, {BET}</Link>
            </li>
            <li>
              <span>2</span>
              <b>post on x</b>
              <p>in your own words, with a short screen recording.</p>
            </li>
            <li>
              <span>3</span>
              <b>paste your post link</b>
              <p>at {count} views. <a href="#paste">paste it below</a>.</p>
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
              <span className="tweet-goal">= {BET} back</span>
            </div>
          </figure>
          <div className="claim-go">
            <a className="gbtn" href={INTENT} target="_blank" rel="noopener noreferrer">
              <XMark size={17} />post on X
            </a>
            <Copy text={EXAMPLE} />
          </div>
          <p className="note">attach a short screen recording of the notch pinging you. posts with a video get far more views.</p>

          <div className="ends2">
            <div>
              <b>{BET}</b>
              <p>hit {count} views and we refund all of it.</p>
            </div>
            <div>
              <b>yours</b>
              <p>miss it and you still keep abble, plus {REWARD}.</p>
            </div>
          </div>

          <div className="paste-box" id="paste">
            <h2>paste your post link</h2>
            <p>at {count} views. send it from the email you sign in to abble with. we check it by hand, usually within a day.</p>
            <Paste email={SITE.email} />
          </div>
          <p className="note">
            or email the link to <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('my abble post')}`}>{SITE.email}</a>. the post is public, mentions abble and stays up. one per person and per x account.
          </p>
        </div>
      </section>
    </div>
  );
}
