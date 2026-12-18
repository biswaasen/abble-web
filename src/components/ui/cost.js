'use client';

import { usePrices } from '@/components/ui/prices';

export default function Cost() {
  const { price, deal } = usePrices();
  return (
    <>
      {deal && <span className="india">{deal.price}</span>}
      <span className={deal ? 'world' : undefined}>{price}</span>
    </>
  );
}
