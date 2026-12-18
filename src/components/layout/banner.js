'use client';

import Link from 'next/link';
import Clock from '@/components/ui/clock';
import Flag from '@/components/ui/flag';
import { buy } from '@/lib/buy';
import { usePrices } from '@/components/ui/prices';
import { reach } from '@/lib/pricing';

export default function Banner() {
  const { price, deal } = usePrices();
  return (
    <div className="launch-bar">
      {deal && (
        <p className="india">
          <Flag /><span className="wide">india launch price: </span>lifetime <span className="wide">for </span><b>{deal.price}</b> <s><span className="sr">regular </span>{price}</s>, <Clock />.
          <button type="button" onClick={buy}>claim →</button>
        </p>
      )}
      <p className={deal ? 'world' : undefined}>
        post <span className="wide">about abble </span>on x, <span className="wide">hit {reach()} views, </span>get your {price} back.
        <Link href="/post">how it works →</Link>
      </p>
    </div>
  );
}
