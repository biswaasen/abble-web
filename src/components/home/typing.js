'use client';
import { useEffect, useRef, useState } from 'react';

export default function Typing({ text, step = 150, hold = 2600 }) {
  const words = text.split(' ');
  const [n, setN] = useState(words.length);
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const total = text.split(' ').length;
    let timer;
    let i = 0;
    const tick = () => {
      i = i >= total ? 0 : i + 1;
      setN(i);
      timer = setTimeout(tick, i === total ? hold : i === 0 ? 500 : step);
    };
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (e.isIntersecting) { i = 0; setN(0); timer = setTimeout(tick, 400); } else setN(total);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, [text, step, hold]);
  return (
    <p ref={ref}>
      {words.slice(0, n).join(' ')}
      <i className="caret" />
    </p>
  );
}
