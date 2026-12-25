'use client';

import { useEffect } from 'react';
import { SITE } from '@/lib/site';
import { start, track } from '@/lib/track';

const LINKS = {
  '/#install': 'Install Clicked',
  '/buy': 'Checkout Started',
  [SITE.download]: 'App Downloaded',
  [SITE.post]: 'Post Started',
  [SITE.claim]: 'Free Key Asked',
  [SITE.handoff]: 'Link Emailed',
};

export default function Track() {
  useEffect(() => {
    start();
    const click = (e) => {
      const link = e.target.closest?.('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      const name = LINKS[href] || (href.startsWith('mailto:') && 'Support Emailed');
      if (name) track(name, { button: link.textContent.replace(/[→›]/g, '').trim() });
    };
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, []);

  return null;
}
