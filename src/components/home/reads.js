'use client';

import { useEffect, useRef, useState } from 'react';
import Petals from '@/components/ui/petals';
import { Claude, Pill } from '@/components/ui/toys';

const WORDS = [<span key="claude" className="stay">claude <Claude /></span>, 'writes', 'a', 'lot.', <span key="abble" className="stay">abble <Pill /></span>, 'tells', 'you', <em key="what">what matters.</em>];

export default function Reads() {
  const ref = useRef(null);
  const [lit, setLit] = useState(WORDS.length);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const read = () => {
      const { top, height } = ref.current.getBoundingClientRect();
      const done = (window.innerHeight * 0.9 - top) / (height + window.innerHeight * 0.08);
      setLit(Math.round(Math.min(1, Math.max(0, done)) * WORDS.length));
    };
    read();
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => {
      window.removeEventListener('scroll', read);
      window.removeEventListener('resize', read);
    };
  }, []);

  return (
    <section className="reads">
      <Petals kinds={['pink', 'yellow', 'blue', 'daisy']} />
      <div className="say">
        <h2 ref={ref}>
          {WORDS.map((word, i) => <span key={i}><span className={i < lit ? 'word lit' : 'word'}>{word}</span> </span>)}
        </h2>
        <p>a short read of every long answer, out loud too.</p>
      </div>
    </section>
  );
}
