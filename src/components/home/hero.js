'use client';

import { useEffect, useRef } from 'react';
import AppleMark from '@/components/ui/applemark';
import Command from '@/components/ui/command';
import Film from '@/components/home/film';
import Flip from '@/components/home/flip';
import Offer from '@/components/ui/offer';
import Priceline from '@/components/ui/priceline';
import { SITE } from '@/lib/site';

export default function Hero() {
  const wrap = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        el.style.setProperty('--my', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener('pointermove', move);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero">
      <div className="hero-text">
        <Offer />
        <h1>abble pings you when <br />your <Flip /> <em>agent</em> needs you.</h1>
        <p className="lede">answer with your voice or a click. hold fn to type anywhere too.</p>
        <div className="cta">
          <a className="gbtn" href="/download"><AppleMark size={20} />install abble<span className="go" aria-hidden="true">→</span></a>
          <a className="gbtn white" href="#how">see how it works</a>
        </div>
        <Command text={SITE.install} className="soft" tag="fastest" />
        <a className="handoff" href={SITE.handoff}>on your phone? email abble to your Mac</a>
        <p className="note"><Priceline /></p>
      </div>

      <div className="stage-wrap" ref={wrap}>
        <div className="icons" aria-hidden="true">
          <span className="ic" style={{ '--l': 88, '--t': -30, '--s': 86, '--d': 1.5, '--f': 6, '--glow': 'rgba(255, 184, 0, 0.3)' }}>
            <img src="/mascot.png" alt="" width="86" height="86" />
          </span>
        </div>

        <Film />
      </div>
    </section>
  );
}
