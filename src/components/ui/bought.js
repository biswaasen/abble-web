'use client';

import { useEffect, useState } from 'react';
import Command from '@/components/ui/command';
import { track } from '@/lib/track';

export default function Bought() {
  const [keys, setKeys] = useState([]);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const paid = query.get('status') === 'succeeded';
    const found = (query.get('license_key') ?? '').split(',').filter((key) => /^[\w-]{4,100}$/.test(key));
    if (paid && found.length) setKeys(found);
    if (window.location.search) window.history.replaceState(null, '', window.location.pathname);
    try {
      if (paid && !localStorage.getItem('abble-bought')) track('Purchase Completed');
      if (paid) localStorage.setItem('abble-bought', '1');
    } catch {}
  }, []);

  if (!keys.length) return <p className="ss">your key is in your email. copy it, open abble in your notch and paste it in.</p>;
  return (
    <>
      <p className="ss">here is your key. copy it, open abble in your notch and paste it in. it&rsquo;s in your email too.</p>
      {keys.map((key) => <Command key={key} text={key} className="one mp-no-track" />)}
    </>
  );
}
