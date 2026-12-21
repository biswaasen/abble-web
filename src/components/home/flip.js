'use client';

import { useEffect, useState } from 'react';
import { AGENTS } from '@/lib/agents';

export default function Flip() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (AGENTS.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setN((k) => k + 1), 2400);
    return () => clearInterval(id);
  }, []);
  const on = n % AGENTS.length;
  const off = n > 0 ? (n - 1) % AGENTS.length : -1;
  return (
    <span className="flip" aria-hidden="true">
      {AGENTS.map((a, i) => (
        <img key={a.name} src={a.logo} alt="" width="64" height="64" className={i === on ? 'on' : i === off ? 'off' : undefined} />
      ))}
    </span>
  );
}
