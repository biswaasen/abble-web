import AppleMark from '@/components/ui/applemark';
import Scene from '@/components/ui/scene';
import Yearly from '@/components/ui/yearly';
import { pricing } from '@/lib/pricing';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Our free offer is over',
  description: 'The free key for a post on X is over. abble is now one payment, yours forever, with no account.',
  path: '/free',
  noindex: true,
});

export default async function Free() {
  const price = await pricing();
  return (
    <div className="page">
      <section className="free-page air">
        <h1 className="sh">our free offer is <em>over</em> now.</h1>
        <div className="monitor">
          <div className="stage">
            <div className="bar" aria-hidden="true"><img src="/mascot96.png" alt="" /></div>
            <div className="step">
              <p>🎉 launch offer, lifetime</p>
              <h2>{price}</h2>
              <Yearly />
              <a className="gbtn" href="/buy">buy abble<span className="go" aria-hidden="true">→</span></a>
              <a className="skip" href="/#install"><AppleMark size={16} />have a key? install abble</a>
            </div>
          </div>
          <Scene name="film" small="free" eager />
        </div>
      </section>
    </div>
  );
}
