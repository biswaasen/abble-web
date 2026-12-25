import Link from 'next/link';
import AppleMark from '@/components/ui/applemark';
import Scene from '@/components/ui/scene';
import { paid, pricing } from '@/lib/pricing';
import { SITE } from '@/lib/site';

export default async function Buy({ title: Title = 'h2' }) {
  const { price, deal } = await pricing();
  const now = paid(price, deal);
  return (
    <section className="buy air" id="pricing">
      <Title className="sh">pay once. <em>yours forever.</em></Title>
      <div className="hill">
        <Scene name="mac" />
        <div className="deals">
          <div className="deal">
            <h2>try it</h2>
            <p className="deal-price">free</p>
            <ul>
              <li>everything, for 7 days</li>
              <li>no account, no card</li>
              <li>claude installs it for you</li>
            </ul>
            <a className="gbtn" href="/#install"><AppleMark size={18} />install free</a>
          </div>
          <div className="deal blue">
            <h2>keep it{deal && <span>christmas price, ends {deal.short}</span>}</h2>
            <p className="deal-price">{now}{deal && <s><span className="sr">instead of </span>{price}</s>}</p>
            <ul>
              <li>one payment, all 1.x updates</li>
              <li>one key works on 5 macs</li>
              <li>7 day money back guarantee</li>
            </ul>
            <a className="gbtn" href="/buy">buy abble · {now}<span className="go" aria-hidden="true">→</span></a>
          </div>
          <p className="deal-note">
            <Link href="/#free">🎁&nbsp; or get it free: post about abble on x, send me the post ›</Link>
            <span>{SITE.needs}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
