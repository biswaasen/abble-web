'use client';

import { useEffect, useState } from 'react';

export default function Bar() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('join');
    const watch = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting));
    watch.observe(hero);
    return () => watch.disconnect();
  }, []);

  const go = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0 });
    document.querySelector('#join input[type="email"]').focus({ preventScroll: true });
  };

  return <a href="#join" className={shown ? 'gbtn bar shown' : 'gbtn bar'} inert={!shown} onClick={go}>join the waitlist</a>;
}
