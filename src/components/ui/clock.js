'use client';

import { useEffect, useState } from 'react';
import { usePrices } from '@/components/ui/prices';
import { left } from '@/lib/pricing';

export default function Clock() {
  const [now, setNow] = useState(null);
  const { deal } = usePrices();
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);
  if (!deal) return null;
  return <span key={now ? 'live' : 'first'} suppressHydrationWarning>ends in {left(Date.parse(deal.ends) - (now ?? Date.now()))}</span>;
}
