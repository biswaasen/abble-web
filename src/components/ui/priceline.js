'use client';

import { usePrices } from '@/components/ui/prices';
import { SITE } from '@/lib/site';

export default function Priceline() {
  const { price, deal } = usePrices();
  return <>{deal ? `${deal.price} once, launch price till ${deal.short}` : `${price} once`}. 7 day money back guarantee. {SITE.needs}.</>;
}
