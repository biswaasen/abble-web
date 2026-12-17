'use client';

import { useEffect, useRef } from 'react';
import Plans from '@/components/ui/plans';

export default function Buy({ open, onClose }) {
  const box = useRef(null);

  useEffect(() => {
    const d = box.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog ref={box} className="buy" aria-labelledby="buy-title" onClose={onClose} onClick={(e) => e.target === box.current && onClose()}>
      <div className="buy-in">
        <button type="button" className="buy-x" aria-label="Close" onClick={onClose}>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
        <img src="/mascot.png" alt="" width="64" height="64" />
        <h2 id="buy-title" className="sr">buy abble</h2>
        <Plans clock onPick={onClose} />
      </div>
    </dialog>
  );
}
