'use client';

import { useEffect } from 'react';
import { SITE } from '@/lib/site';
import { start, track } from '@/lib/track';

export default function Track() {
  useEffect(() => {
    start();
    const click = (e) => {
      const link = e.target.closest?.('a[href]');
      if (link?.getAttribute('href').startsWith(`mailto:${SITE.email}`)) track('Support Emailed', { button: link.textContent.trim() });
    };
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, []);

  return null;
}
