'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Petals from '@/components/ui/petals';
import { AGENTS } from '@/lib/agents';

const FN = <span className="toy toy-fn" aria-hidden="true">fn</span>;
const WAVE = <span className="toy toy-wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>;
const LOGOS = <span className="toy toy-logos" aria-hidden="true">{AGENTS.map((a) => <img key={a.name} src={a.logo} alt="" width="96" height="96" />)}</span>;
const NOTCH = <span className="toy toy-notch" aria-hidden="true"><img src="/mascot96.png" alt="" width="64" height="64" /><span className="bars on"><i /><i /><i /><i /><i /></span></span>;

const TALK = ['hold', FN, 'and', <span key="talk">talk {WAVE}</span>, 'in', <em key="any">any app.</em>, 'let', 'go,', 'it’s', 'typed.'];
const AGENT = ['all', 'your', <span key="agents">agents {LOGOS}</span>, 'ask', 'in', <em key="one">one notch.</em>, NOTCH, 'you', 'just', 'say', 'yes.'];

function Say({ id, words, children }) {
  const ref = useRef(null);
  const [lit, setLit] = useState(words.length);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const read = () => {
      const { top, height } = ref.current.getBoundingClientRect();
      const done = (window.innerHeight * 0.9 - top) / (height + window.innerHeight * 0.08);
      setLit(Math.round(Math.min(1, Math.max(0, done)) * words.length));
    };
    read();
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => {
      window.removeEventListener('scroll', read);
      window.removeEventListener('resize', read);
    };
  }, [words.length]);

  return (
    <div className="say" id={id}>
      <h2 ref={ref}>
        {words.map((word, i) => <span key={i}><span className={i < lit ? 'word lit' : 'word'}>{word}</span> </span>)}
      </h2>
      <p>{children}</p>
    </div>
  );
}

export default function Story() {
  return (
    <section className="story">
      <Petals />
      <Say id="dictation" words={TALK}>works offline. your voice never leaves your mac.</Say>
      <Say id="agents" words={AGENT}>claude code, codex, copilot, gemini and more. <Link href="/support#agents">see them all ›</Link></Say>
    </section>
  );
}
