'use client';

import { useState } from 'react';

export default function Command({ text }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="cmd">
      <code>{text}</code>
      <button type="button" onClick={copy}>{copied ? 'copied' : 'copy'}</button>
    </div>
  );
}
