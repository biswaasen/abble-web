import Link from 'next/link';
import XMark from '@/components/ui/xmark';
import { BET, REWARD, now, reach } from '@/lib/pricing';

export default function Plans() {
  return (
    <div className="plans">
      <div className="plan">
        <p className="price"><b>{now()}</b><span>once</span></p>
        <p className="per">keep abble. all 1.x updates. nothing else needed.</p>
        <Link href="/download" className="gbtn">buy {now()}</Link>
      </div>
      <div className="plan plan-free" id="bet">
        <p className="price"><b>{BET}</b><span>bet on yourself</span></p>
        <p className="per">post about abble on x. hit {reach()} views and we refund all {BET}.</p>
        <Link href="/post" className="gbtn"><XMark size={16} />take the bet</Link>
        <p className="miss">miss it and you still keep abble, plus {REWARD}</p>
      </div>
    </div>
  );
}
