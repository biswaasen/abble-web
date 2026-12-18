'use client';

import { createContext, useContext } from 'react';

const Context = createContext({ price: null, deal: null });

export default function Prices({ value, children }) {
  return <Context value={value}>{children}</Context>;
}

export const usePrices = () => useContext(Context);
