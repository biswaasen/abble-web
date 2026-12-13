import Link from 'next/link';
import { PLANS } from '@/lib/pricing';
import AppleMark from '@/components/ui/applemark';

export default function Plans() {
  return (
    <div className="plans">
      {PLANS.map((p) => (
        <div key={p.id} className="plan">
          <div className="plan-body">
            <h3>{p.name}</h3>
            <p className="blurb">{p.blurb}</p>
            <p className="price">{p.price}</p>
            <p className="per">{p.per}</p>
            <ul>
              {p.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
            {p.join && (
              <Link href="/download" className="gbtn">
                <AppleMark size={20} />join the beta
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
