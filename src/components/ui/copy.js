'use client';

import { useState } from 'react';

export default function Copy({ text }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return <button type="button" onClick={copy}>{copied ? 'copied' : 'copy'}</button>;
}
