'use client';

import { useEffect, useRef, useState } from 'react';
import { PROMPT, SITE } from '@/lib/site';
import { track } from '@/lib/track';

export default function Install() {
  const [copied, setCopied] = useState(null);
  const line = useRef(null);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (command, text) => {
    track('Command Copied', { command });
    try {
      await navigator.clipboard.writeText(text);
      clearTimeout(timer.current);
      setCopied(command);
      timer.current = setTimeout(() => setCopied(null), 6000);
    } catch {
      window.getSelection().selectAllChildren(line.current);
    }
  };

  return (
    <div className="card">
      <h2 className="mac">paste this to your <img src="/apps/terminal.svg" alt="" width="36" height="36" /> terminal.</h2>
      <h2 className="phone">abble lives on your mac.</h2>
      <p className="mac">it installs abble for you. no key yet? <a href="/buy">buy one</a>.</p>
      <p className="phone">send yourself the link, and open it there.</p>
      <div className="paste mac">
        <span ref={line}>{SITE.install}</span>
        <button type="button" className="act white" onClick={() => copy('install', SITE.install)} aria-live="polite">{copied === 'install' ? 'copied. now paste it' : 'copy'}</button>
      </div>
      <p className="or mac">or <button type="button" className="act" onClick={() => copy('prompt', PROMPT)} aria-live="polite"><img src="/apps/claude.png" alt="" width="22" height="22" />{copied === 'prompt' ? 'copied. now paste it to claude' : 'copy it for claude'}</button></p>
      <a className="act white phone" href={SITE.handoff}>email it to my mac</a>
    </div>
  );
}
