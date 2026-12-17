import Link from 'next/link';
import XMark from '@/components/ui/xmark';
import { BET, PRICE, REWARD, launch, now, reach } from '@/lib/pricing';

export default function Plans() {
  const sale = launch();
  return (
    <div className="plans">
      <div className="plan plan-main">
        {sale && <p className="plan-tag">launch price, ends {sale.short}</p>}
        <p className="price"><b>{now()}</b>{sale && <s><span className="sr">was </span>{PRICE}</s>}<span>once</span></p>
        <p className="per">keep abble. all 1.x updates. nothing else needed.</p>
        <Link href="/download" className="gbtn">buy {now()}</Link>
      </div>
      <div className="plan plan-bet" id="bet">
        <p className="price"><b>{BET}</b><span>bet on yourself</span></p>
        <p className="per">post about abble on x. hit {reach()} views and we refund all {BET}.</p>
        <Link href="/post" className="gbtn line"><XMark size={16} />take the bet</Link>
        <p className="miss">miss it and you still keep abble, plus {REWARD}.</p>
      </div>
    </div>
  );
}
