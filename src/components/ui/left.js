'use client';

import { useEffect, useState } from 'react';

export default function Left({ ends, until }) {
  const [days, setDays] = useState(null);

  useEffect(() => {
    const tick = () => setDays(Math.max(0, Math.ceil((Date.parse(ends) - Date.now()) / 86400000)));
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, [ends]);

  if (days === null) return <span className="left">until {until}</span>;
  if (days === 0) return null;
  return <span className="left">{days === 1 ? 'last day' : `${days} days left`}</span>;
}
