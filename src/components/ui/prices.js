'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const Context = createContext({ price: null, deal: null });

export default function Prices({ value, children }) {
  const [over, setOver] = useState(false);
  const ends = value.deal?.ends;
  useEffect(() => {
    if (!ends) return;
    const check = () => setOver(Date.now() >= Date.parse(ends));
    check();
    const id = setInterval(check, 15000);
    return () => clearInterval(id);
  }, [ends]);
  return <Context value={over ? { price: value.price, deal: null } : value}>{children}</Context>;
}

export const usePrices = () => useContext(Context);
