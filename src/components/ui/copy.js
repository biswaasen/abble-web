'use client';

import { useState } from 'react';
import { SITE } from '@/lib/site';
import { track } from '@/lib/track';

const ICON = {
  copy: 'M9 9h10v10H9zM5 15V5h10',
  done: 'M5 12.5l4.5 4.5L19 7.5',
};

export default function Copy({ text, className, label, children }) {
  const [copied, setCopied] = useState(false);

  async function copy(e) {
    const code = e.currentTarget.querySelector('code');
    track('Command Copied', { command: ['install', 'connect', 'unblock'].find((key) => SITE[key] === text) ?? 'key' });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
    }
  }

  return (
    <button type="button" className={className ? `cmd ${className}` : 'cmd'} onClick={copy} aria-label={copied ? 'copied' : `copy ${text}`}>
      {children}
      <span aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d={copied ? ICON.done : ICON.copy} />
        </svg>
        {label && (copied ? 'copied' : 'copy')}
      </span>
    </button>
  );
}
