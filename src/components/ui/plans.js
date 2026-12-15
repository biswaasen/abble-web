import Link from 'next/link';
import AppleMark from '@/components/ui/applemark';
import Deal from '@/components/ui/deal';
import XMark from '@/components/ui/xmark';
import { PLANS, PRICE, launch } from '@/lib/pricing';

export default function Plans() {
  const sale = launch();
  return (
    <div className="plans">
      {PLANS.map((p) => (
        <div key={p.id} className={`plan${p.deal ? ' plan-deal' : ''}`}>
          <div className="plan-body">
            <h3>{p.name}</h3>
            <p className="blurb">{p.blurb}</p>
            {p.deal ? (
              <Deal className="deal price" />
            ) : (
              <>
                <p className="price">{sale ? sale.price : PRICE}</p>
                <p className="per">{sale ? `once. launch price until ${sale.until}, then ${PRICE}.` : 'once. yours to keep, no subscription.'}</p>
              </>
            )}
            <ul>
              {p.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
            {p.deal ? (
              <Link href="/post" className="gbtn xbtn">
                <XMark size={16} />post
              </Link>
            ) : (
              <Link href="/download" className="gbtn">
                <AppleMark size={20} />download
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
