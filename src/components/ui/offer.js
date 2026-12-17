import Link from 'next/link';
import XMark from '@/components/ui/xmark';
import { india } from '@/lib/pricing';

export default function Offer({ local = true }) {
  const deal = india();
  return (
    <>
      {local && deal && <Link className="offer india" href="/pricing">india launch price, {deal.price} till {deal.short} ›</Link>}
      <Link className={`offer${local && deal ? ' world' : ''}`} href="/post">post on <XMark size={14} /><span className="sr">X</span><span>, get it for free ›</span></Link>
    </>
  );
}
