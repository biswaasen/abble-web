'use client';

import Link from 'next/link';
import AppleMark from '@/components/ui/applemark';
import Buy from '@/components/ui/buy';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BUY } from '@/lib/buy';
import { PRICE, launch } from '@/lib/pricing';

const LINKS = [
  ['/#claude-code', 'agents'],
  ['/#dictation', 'dictation'],
  ['/pricing', 'pricing'],
  ['/teams', 'teams'],
  ['/blog', 'blog'],
];

const seen = () => {
  try {
    return Boolean(localStorage.getItem('abble-bought') || localStorage.getItem('abble-seen'));
  } catch {
    return true;
  }
};

export default function Nav({ slots }) {
  const path = usePathname();
  const top = useRef(null);
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const [buy, setBuy] = useState(false);
  const sale = launch();
  const on = (href) => (path === href || path.startsWith(`${href}/`) ? 'page' : undefined);
  const close = () => setOpen(false);
  const show = () => {
    close();
    setBuy(true);
  };

  useEffect(() => {
    const check = () => setLifted(window.scrollY > 8);
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener(BUY, show);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener(BUY, show);
    };
  }, []);

  useEffect(() => {
    if (!launch() || path === '/thanks' || seen()) return;
    const id = setTimeout(() => {
      if (seen()) return;
      try {
        localStorage.setItem('abble-seen', '1');
      } catch {}
      show();
    }, 3000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const away = (e) => top.current && !top.current.contains(e.target) && close();
    const key = (e) => e.key === 'Escape' && close();
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  return (
    <div className="top" ref={top}>
      <nav className={`bar${lifted || open ? ' lifted' : ''}`} aria-label="Main">
        <Link href="/" className="brand" onClick={close}>
          <img src="/mascot96.png" alt="" width="30" height="30" />
          <span>abble</span>
        </Link>
        <div className="pill">
          <button type="button" className="pill-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <span className="pill-icon" aria-hidden="true"><i /><i /></span>menu
          </button>
          {sale ? (
            <button type="button" className="pill-buy" onClick={show}>buy · {sale.price}</button>
          ) : (
            <Link href="/pricing" className="pill-buy" onClick={close}>buy · {PRICE}</Link>
          )}
        </div>
        <div className="bar-r">
          <Link href="/download" className="gbtn sm" aria-label="download" onClick={close}><AppleMark size={15} /><span>download</span></Link>
        </div>
      </nav>
      {open && (
        <div className="sheet" id="menu">
          {LINKS.map(([href, label]) => <Link key={href} href={href} aria-current={on(href)} onClick={close}>{label}</Link>)}
        </div>
      )}
      <Buy open={buy} onClose={() => setBuy(false)} slots={slots} />
    </div>
  );
}
