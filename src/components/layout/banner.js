'use client';

import Link from 'next/link';
import Clock from '@/components/ui/clock';
import { buy } from '@/lib/buy';
import { usePrices } from '@/components/ui/prices';
import { reach } from '@/lib/pricing';

export default function Banner() {
  const { price, deal } = usePrices();
  return (
    <div className="launch-bar">
      {deal ? (
        <p>
          <span className="party" aria-hidden="true">🎉</span>launch price: lifetime for <span className="pair"><b>{deal.price}</b> <s><span className="sr">regular </span>{price}</s>,</span> <Clock />.
          <button type="button" onClick={buy}>claim →</button>
        </p>
      ) : (
        <p>
          post <span className="wide">about abble </span>on x, hit {reach()} views, get your {price} back.
          <Link href="/refund#x">how it works →</Link>
        </p>
      )}
    </div>
  );
}
