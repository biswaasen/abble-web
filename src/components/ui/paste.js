'use client';

import { useState } from 'react';

const POST = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/\w{1,15}\/status\/\d+/;

export default function Paste({ email }) {
  const [link, setLink] = useState('');
  const ok = POST.test(link.trim());
  const send = (e) => {
    e.preventDefault();
    if (!ok) return;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('my abble post')}&body=${encodeURIComponent(link.trim())}`;
  };
  return (
    <form className="paste" onSubmit={send}>
      <input type="url" inputMode="url" placeholder="https://x.com/you/status/…" aria-label="your post link" value={link} onChange={(e) => setLink(e.target.value)} required />
      <button type="submit" className="gbtn" disabled={!ok}>send link</button>
    </form>
  );
}
