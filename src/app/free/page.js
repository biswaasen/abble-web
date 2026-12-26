import AppleMark from '@/components/ui/applemark';
import Scene from '@/components/ui/scene';
import { paid, pricing } from '@/lib/pricing';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Our free offer is over',
  description: 'The free key for a post on X is over. abble is still free to try for 7 days, with no account.',
  path: '/free',
  noindex: true,
});

export default async function Free() {
  const { price, deal } = await pricing();
  const now = paid(price, deal);
  return (
    <div className="page">
      <section className="free-page air">
        <h1 className="sh">our free offer is <em>over</em> now.</h1>
        <div className="monitor">
          <div className="stage">
            <div className="bar" aria-hidden="true"><img src="/mascot96.png" alt="" /></div>
            <div className="step">
              <p>🎉 {deal ? 'launch offer' : 'yours forever'}</p>
              <h2>{now}{deal && <s><span className="sr">instead of </span>{price}</s>}</h2>
              <p>lifetime, no signups</p>
              <a className="gbtn" href="/buy">buy abble<span className="go" aria-hidden="true">→</span></a>
              <a className="skip" href="/#install"><AppleMark size={16} />or try it free for 7 days</a>
            </div>
          </div>
          <Scene name="film" small="free" eager />
        </div>
      </section>
    </div>
  );
}
