'use client';

import { useEffect } from 'react';

export default function Get() {
  useEffect(() => {
    const arrive = () => window.location.hash === '#download' && window.location.replace('/download');
    arrive();
    window.addEventListener('hashchange', arrive);
    return () => window.removeEventListener('hashchange', arrive);
  }, []);

  return null;
}
