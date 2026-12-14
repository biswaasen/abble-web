import Link from 'next/link';
import AppleMark from '@/components/ui/applemark';
import Deal from '@/components/ui/deal';
import XMark from '@/components/ui/xmark';
import { PLANS } from '@/lib/pricing';

export default function Plans() {
  return (
    <div className="plans">
      {PLANS.map((p) => (
        <div key={p.id} className={`plan${p.deal ? ' plan-deal' : ''}`}>
          <div className="plan-body">
            <h3>{p.name}</h3>
            <p className="blurb">{p.blurb}</p>
            {p.deal ? <Deal className="deal price" /> : <p className="price">{p.price}</p>}
            {p.per && <p className="per">{p.per}</p>}
            <ul>
              {p.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
            {p.join && (
              <Link href="/download" className="gbtn">
                <AppleMark size={20} />download
              </Link>
            )}
            {p.deal && (
              <Link href="/post" className="gbtn xbtn">
                <XMark size={16} />post
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
