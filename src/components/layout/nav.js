'use client';

import Link from 'next/link';
import Buy from '@/components/ui/buy';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BUY, WATCHED } from '@/lib/buy';
import { usePrices } from '@/components/ui/prices';
import { track } from '@/lib/track';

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

export default function Nav() {
  const path = usePathname();
  const top = useRef(null);
  const [open, setOpen] = useState(false);
  const [buy, setBuy] = useState(false);
  const { price, deal } = usePrices();
  const on = (href) => (path === href || path.startsWith(`${href}/`) ? 'page' : undefined);
  const close = () => setOpen(false);
  const show = (from) => {
    track('Price Opened', { from });
    close();
    setBuy(true);
  };

  useEffect(() => {
    const banner = () => show('banner');
    window.addEventListener(BUY, banner);
    return () => window.removeEventListener(BUY, banner);
  }, []);

  useEffect(() => {
    if (path === '/thanks' || seen()) return;
    const offer = () => {
      if (seen() || document.querySelector('dialog[open]')) return;
      try {
        localStorage.setItem('abble-seen', '1');
      } catch {}
      show('popup');
    };
    if (path === '/') {
      window.addEventListener(WATCHED, offer);
      return () => window.removeEventListener(WATCHED, offer);
    }
    const id = setTimeout(offer, 3000);
    return () => clearTimeout(id);
  }, [path]);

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
      <nav className="bar" aria-label="Main">
        <Link href="/" className="brand" onClick={close}>
          <img src="/mascot96.png" alt="" width="32" height="32" />
          <span>abble</span>
        </Link>
        <div className="pill">
          <button type="button" className="pill-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            <span className="pill-icon" aria-hidden="true"><i /><i /></span>menu
          </button>
          <button type="button" className="pill-buy" onClick={() => show('menu')}>
            buy · {deal ? deal.price : price}
          </button>
        </div>
        <div className="bar-r">
          <Link href="/#claude-code" onClick={close}>agents</Link>
          <Link href="/pricing" aria-current={on('/pricing')} onClick={close}>pricing</Link>
          <a href="/download" onClick={close}>log in</a>
        </div>
      </nav>
      {open && (
        <div className="sheet" id="menu">
          {LINKS.map(([href, label]) => <Link key={href} href={href} aria-current={on(href)} onClick={close}>{label}</Link>)}
        </div>
      )}
      <Buy open={buy} onClose={() => setBuy(false)} />
    </div>
  );
}
