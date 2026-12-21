'use client';

import { useEffect } from 'react';

export default function Get() {
  useEffect(() => {
    const arrive = () => window.location.hash === '#download' && window.location.replace('/download');
    const click = (e) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (e.target.closest?.('a')?.getAttribute('href') === '/download') sessionStorage.setItem('download', '1');
    };
    arrive();
    document.addEventListener('click', click, true);
    window.addEventListener('hashchange', arrive);
    return () => {
      document.removeEventListener('click', click, true);
      window.removeEventListener('hashchange', arrive);
    };
  }, []);

  return null;
}
