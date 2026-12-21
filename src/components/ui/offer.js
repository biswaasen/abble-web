'use client';

import Link from 'next/link';
import XMark from '@/components/ui/xmark';
import { usePrices } from '@/components/ui/prices';

export default function Offer() {
  const { deal } = usePrices();
  if (deal) return null;
  return <Link className="offer" href="/refund#x">post on <XMark size={14} /><span className="sr">X</span><span>, get it for free ›</span></Link>;
}
