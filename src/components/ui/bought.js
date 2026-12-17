'use client';

import { useEffect } from 'react';

export default function Bought() {
  useEffect(() => {
    try {
      localStorage.setItem('abble-bought', '1');
    } catch {}
  }, []);
  return null;
}
