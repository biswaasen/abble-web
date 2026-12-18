'use client';

import Link from 'next/link';
import AppleMark from '@/components/ui/applemark';
import Clock from '@/components/ui/clock';
import Cost from '@/components/ui/cost';
import { usePrices } from '@/components/ui/prices';
import { reach } from '@/lib/pricing';

export default function Plans({ clock = false, onPick }) {
  const { price, deal } = usePrices();
  return (
    <>
      <div className="plan">
        {deal && <p className="plan-tag india">launch price, {clock ? <Clock /> : `ends ${deal.short}`}</p>}
        <p className="price">
          {deal && <span className="india"><b>{deal.price}</b><s><span className="sr">regular </span>{price}</s></span>}
          <b className={deal ? 'world' : undefined}>{price}</b>
          <span>once</span>
        </p>
        <ul className="plan-list">
          <li>yours forever, all 1.x updates</li>
          <li>pings you when claude code needs you</li>
          <li>dictation in any app, works offline</li>
        </ul>
        <Link href="/download" className="gbtn" onClick={onPick}><AppleMark size={18} />try free for 7 days</Link>
        <Link href="/download" className="gbtn white" onClick={onPick}>buy now</Link>
      </div>
      <Link href="/post" className="plan-refund" onClick={onPick}>post about abble on x, hit {reach()} views, get your <Cost /> back ›</Link>
    </>
  );
}
