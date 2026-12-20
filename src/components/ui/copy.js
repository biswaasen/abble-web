'use client';

import { useState } from 'react';

export default function Copy({ text, children }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button type="button" className="cmd" onClick={copy}>
      {children}
      <span aria-live="polite">{copied ? 'copied' : 'copy'}</span>
    </button>
  );
}
