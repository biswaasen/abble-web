'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { PROMPT, SITE } from '@/lib/site';
import { track } from '@/lib/track';

export default function Install({ close }) {
  const [copied, setCopied] = useState(false);
  const text = useRef(null);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    track('Command Copied', { command: 'prompt' });
    try {
      await navigator.clipboard.writeText(PROMPT);
      clearTimeout(timer.current);
      setCopied(true);
      timer.current = setTimeout(() => setCopied(false), 6000);
    } catch {
      window.getSelection().selectAllChildren(text.current);
    }
  };

  return (
    <div className="card">
      <h2 className="mac">paste this to <img src="/apps/claude.png" alt="" width="36" height="36" /> claude.</h2>
      <h2 className="phone">abble lives on your mac.</h2>
      <p className="mac">it installs abble for you. free for 7 days.</p>
      <p className="phone">send yourself the link, and open it there.</p>
      <div className="paste mac">
        <span ref={text}>{PROMPT}</span>
        <button type="button" className="act white" onClick={copy} aria-live="polite">{copied ? 'copied. now paste it' : 'copy'}</button>
      </div>
      <a className="act white phone" href={SITE.handoff}>email it to my mac</a>
      <p className="self mac">works with any agent. no agent? <Link href="/support#install-yourself" onClick={close}>install it yourself</Link></p>
    </div>
  );
}
