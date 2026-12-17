'use client';

import { buy } from '@/lib/buy';
import { PRICE, launch } from '@/lib/pricing';

export default function Banner({ slots }) {
  const sale = launch();
  if (!sale) return null;
  return (
    <div className="launch-bar">
      <p>
        launch price: {sale.price} <s><span className="sr">was </span>{PRICE}</s>, ends {sale.short}.
        {slots && <> {slots.cap - slots.used} of {slots.cap} left.</>}
        <button type="button" onClick={buy}>claim →</button>
      </p>
    </div>
  );
}
