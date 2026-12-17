'use client';

import Link from 'next/link';
import AppleMark from '@/components/ui/applemark';
import Buy from '@/components/ui/buy';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { launch } from '@/lib/pricing';

const LINKS = [
  ['/#claude-code', 'agents'],
  ['/#dictation', 'dictation'],
  ['/pricing', 'pricing'],
  ['/teams', 'teams'],
  ['/blog', 'blog'],
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const [buy, setBuy] = useState(false);
  const sale = launch();
  const on = (href) => (path === href || path.startsWith(`${href}/`) ? 'page' : undefined);
  const close = () => setOpen(false);
  const pick = (href) => (e) => {
    close();
    if (href !== '/pricing' || !sale || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setBuy(true);
  };

  useEffect(() => {
    const check = () => setLifted(window.scrollY > 8);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  return (
    <div className="top">
      <nav className={`bar${lifted || open ? ' lifted' : ''}`} aria-label="Main">
        <Link href="/" className="brand" onClick={close}>
          <img src="/mascot96.png" alt="" width="30" height="30" />
          <span>abble</span>
        </Link>
        <div className="bar-links">
          {LINKS.map(([href, label]) => <Link key={href} href={href} aria-current={on(href)} onClick={pick(href)}>{label}</Link>)}
        </div>
        <div className="bar-r">
          {sale && <button type="button" className="buy-chip" onClick={() => setBuy(true)}>{sale.price} once</button>}
          <Link href="/download" className="gbtn sm"><AppleMark size={15} />download</Link>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Menu'} onClick={() => setOpen(!open)}>
            <i /><i />
          </button>
        </div>
      </nav>
      {open && (
        <div className="sheet" id="menu">
          {LINKS.map(([href, label]) => <Link key={href} href={href} onClick={pick(href)}>{label}</Link>)}
          <Link href="/download" className="gbtn" onClick={close}><AppleMark />download</Link>
        </div>
      )}
      <Buy open={buy} onClose={() => setBuy(false)} />
    </div>
  );
}
