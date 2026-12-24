'use client';

import { useEffect } from 'react';
import { track } from '@/lib/track';

export default function Bought() {
  useEffect(() => {
    const paid = new URLSearchParams(window.location.search).get('status') === 'succeeded';
    try {
      if (paid && !localStorage.getItem('abble-bought')) track('Purchase Completed');
      localStorage.setItem('abble-bought', '1');
    } catch {}
  }, []);
  return null;
}
