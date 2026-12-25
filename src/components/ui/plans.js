import Link from 'next/link';
import AppleMark from '@/components/ui/applemark';
import { paid, pricing, reach } from '@/lib/pricing';
import { SITE } from '@/lib/site';

export default async function Plans() {
  const { price, deal } = await pricing();
  return (
    <>
      <div className="plan">
        {deal && <p className="plan-tag">christmas offer, ends {deal.short}</p>}
        <p className="price">
          <b>{paid(price, deal)}</b>
          {deal && <s><span className="sr">instead of </span>{price}</s>}
          <span>once</span>
        </p>
        <ul className="plan-list">
          <li>no account needed</li>
          <li>yours forever, all 1.x updates</li>
          <li>7 day money back guarantee</li>
          <li>pings you when your agent needs you</li>
          <li>dictation in any app, works offline</li>
        </ul>
        <a href="/buy" className="gbtn">buy now<span className="go" aria-hidden="true">→</span></a>
        <a href="/download" className="gbtn white"><AppleMark size={18} />use it free for 7 days</a>
        <p className="plan-needs">{SITE.needs}</p>
      </div>
      <Link href="/refund#x" className="plan-refund">post about abble on x, hit {reach()} views, get your {paid(price, deal)} back ›</Link>
    </>
  );
}
