'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const LINKS = [
  ['/#claude-code', 'agents'],
  ['/#dictation', 'dictation'],
  ['/pricing', 'pricing'],
  ['/teams', 'teams'],
  ['/blog', 'blog'],
];

export default function Nav({ price }) {
  const path = usePathname();
  const top = useRef(null);
  const [open, setOpen] = useState(false);
  const on = (href) => (path === href || path.startsWith(`${href}/`) ? 'page' : undefined);
  const close = () => setOpen(false);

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
          <a href="/buy" className="pill-buy" onClick={close}>buy · {price}</a>
        </div>
        <div className="bar-r">
          <Link href="/#claude-code" onClick={close}>agents</Link>
          <Link href="/pricing" aria-current={on('/pricing')} onClick={close}>pricing</Link>
          <a href="/download" onClick={close}>install</a>
        </div>
      </nav>
      {open && (
        <div className="sheet" id="menu">
          {LINKS.map(([href, label]) => <Link key={href} href={href} aria-current={on(href)} onClick={close}>{label}</Link>)}
        </div>
      )}
    </div>
  );
}
