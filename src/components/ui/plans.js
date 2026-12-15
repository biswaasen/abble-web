import Link from 'next/link';
import AppleMark from '@/components/ui/applemark';
import Left from '@/components/ui/left';
import Price from '@/components/ui/price';
import XMark from '@/components/ui/xmark';
import { PAY, POST, PRICE, VIEWS, launch } from '@/lib/pricing';

export default function Plans() {
  const sale = launch();
  return (
    <div className="plans">
      <div className="plan">
        <p className="plan-name">pay once</p>
        <Price was={sale && PRICE} now={sale ? sale.price : PRICE} />
        <p className="per">{sale ? <>launch price <Left ends={sale.ends} until={sale.until} /></> : 'once. no subscription.'}</p>
        <Link href="/download" className="gbtn">
          <AppleMark size={20} />download, 7 days free
        </Link>
        <ul>
          {PAY.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </div>
      <div className="plan plan-free">
        <p className="plan-name">post once</p>
        <Price was={sale ? sale.price : PRICE} now="$0" />
        <p className="per">post on X, reach {VIEWS} views</p>
        <Link href="/post" className="gbtn">
          <XMark size={16} />post on X
        </Link>
        <ul>
          {POST.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </div>
  );
}
