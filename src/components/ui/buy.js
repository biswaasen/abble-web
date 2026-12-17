'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import AppleMark from '@/components/ui/applemark';
import Price from '@/components/ui/price';
import { BET, PRICE, launch } from '@/lib/pricing';

export default function Buy({ open, onClose }) {
  const box = useRef(null);
  const sale = launch();

  useEffect(() => {
    const d = box.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  if (!sale) return null;
  return (
    <dialog ref={box} className="buy" aria-labelledby="buy-title" onClose={onClose} onClick={(e) => e.target === box.current && onClose()}>
      <div className="buy-in">
        <button type="button" className="buy-x" aria-label="Close" onClick={onClose}>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
        <img src="/mascot.png" alt="" width="72" height="72" />
        <p className="buy-label">launch price, ends {sale.short}</p>
        <h2 id="buy-title">abble, yours forever</h2>
        <Price was={PRICE} now={sale.price} />
        <Link href="/download" className="gbtn" onClick={onClose}><AppleMark size={18} />try free for 7 days</Link>
        <Link href="/download" className="gbtn white" onClick={onClose}>buy now, {sale.price}</Link>
        <Link href="/pricing#bet" className="buy-bet" onClick={onClose}>or bet {BET} on yourself</Link>
      </div>
    </dialog>
  );
}
