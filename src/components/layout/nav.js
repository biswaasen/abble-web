'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Install from '@/components/layout/install';

const INSTALL = '/#install';

export default function Nav() {
  const panel = useRef(null);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const land = () => window.location.hash === '#install' && setOpen(true);
    const click = (e) => {
      if (e.metaKey || e.ctrlKey || !e.target.closest?.(`a[href="${INSTALL}"]`)) return;
      e.preventDefault();
      setOpen((now) => !now);
    };
    land();
    window.addEventListener('hashchange', land);
    document.addEventListener('click', click, true);
    return () => {
      window.removeEventListener('hashchange', land);
      document.removeEventListener('click', click, true);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    panel.current.focus({ preventScroll: true });
    const away = (e) => !panel.current.contains(e.target) && !e.target.closest(`a[href="${INSTALL}"]`) && close();
    const key = (e) => e.key === 'Escape' && close();
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  return (
    <>
      <header className="top">
        <Link href="/" className="brand" onClick={close}>
          <img src="/mascot96.png" alt="" width="36" height="36" />abble
        </Link>
      </header>
      <div className={open ? 'drop open' : 'drop'} id="install" ref={panel} tabIndex={-1} inert={!open} role="region" aria-label="install abble">
        <Install close={close} />
      </div>
    </>
  );
}
