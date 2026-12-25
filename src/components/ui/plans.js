import AppleMark from '@/components/ui/applemark';
import { pricing } from '@/lib/pricing';
import { SITE } from '@/lib/site';

export default async function Plans() {
  const price = await pricing();
  return (
    <div className="plan">
      <p className="price"><b>free</b><span>for a month</span></p>
      <ul className="plan-list">
        <li>no card, no login</li>
        <li>pings you when your agent needs you</li>
        <li>dictation in any app, works offline</li>
        <li>after a month, {price} once. yours forever</li>
      </ul>
      <a href="/download" className="gbtn"><AppleMark size={18} />try it for free<span className="go" aria-hidden="true">→</span></a>
      <a href="/buy" className="gbtn white">month over? get your key</a>
      <p className="plan-needs">{SITE.needs}</p>
    </div>
  );
}
