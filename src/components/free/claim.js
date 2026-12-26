'use client';

import { useEffect, useRef, useState } from 'react';
import Given from '@/components/free/given';
import AppleMark from '@/components/ui/applemark';
import Scene from '@/components/ui/scene';
import { SITE } from '@/lib/site';
import { track } from '@/lib/track';

const compose = (tag) =>
  `https://x.com/intent/post?text=${encodeURIComponent(`\n\ni'm getting a free key for this post. my code: ${tag}  https://abble.si/?utm_source=x&utm_medium=freekey`)}`;

const line = (tag) => `my code: ${tag}`;

const SAY = {
  link: () => 'that isn’t a link to a post. open your post on x, copy its link and paste it here.',
  missing: () => 'i can’t find that post. check that it’s public and not deleted.',
  tag: (tag) => `your code isn’t in that post. it needs this line: ${line(tag)}`,
  long: (tag) => `x cuts long posts, so i can’t see all of it. put “free key” and “${line(tag)}” near the top, then paste the link again.`,
  free: () => 'say in the post that it’s for a free key.',
  abble: () => 'write the word abble in your post.',
  words: () => 'add a few words of your own about abble. 20 letters or more.',
  claimed: () => 'that post or x account already got a key. it’s one per person.',
  paid: () => 'turn on paid partnership on your post, then tick the box.',
  many: () => 'that’s a lot of tries. try again in an hour.',
  x: () => 'x isn’t answering, try again in a minute',
  cookie: () => 'i lost track of you. turn on cookies, then load this page again.',
  failed: () => 'something went wrong. try again in a minute.',
};

async function call(body) {
  try {
    const response = await fetch('/api/free', body && { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    return await response.json();
  } catch {
    return { error: 'failed' };
  }
}

export default function Claim() {
  const [seat, setSeat] = useState(null);
  const [link, setLink] = useState('');
  const [paid, setPaid] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const sending = useRef(false);

  const open = !seat || seat.state === 'open';

  useEffect(() => {
    if (!open) return;
    const look = async () => {
      if (document.hidden || sending.current) return;
      const next = await call();
      if (sending.current) return;
      if (next.state) setSeat(next);
      else setError((now) => now ?? next.error);
    };
    look();
    const timer = setInterval(look, 30000);
    return () => clearInterval(timer);
  }, [open]);

  const submit = async (e) => {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setBusy(true);
    setError(null);
    track('Free Key Asked');
    const { fresh, ...next } = await call({ link, paid });
    if (fresh) track('Free Key Given');
    if (next.state) setSeat(next);
    else if (next.error === 'gone') setSeat({ ...seat, state: 'gone', left: 0 });
    else setError(next.error);
    sending.current = false;
    setBusy(false);
  };

  return (
    <>
      <p className="left" aria-live="polite">{seat ? `${seat.left} of ${seat.total || 25} left` : '\u00a0'}</p>
      <div className="hill">
        <Scene name="mac" eager />
        <div className={open ? 'deals' : 'deals one'}>
          {open && (
            <>
              <div className="deal">
                <h2><b>1</b>post about abble on x</h2>
                <a className="gbtn" href={seat ? compose(seat.tag) : undefined} aria-disabled={!seat} target="_blank" rel="noopener" onClick={() => seat && track('Post Started')}>write my post<span className="go" aria-hidden="true">→</span></a>
                <p className="small">say what you really think. before you post, open content disclosure on x and turn on paid partnership. x asks for this when you get something free.</p>
              </div>
              <form className="deal blue" onSubmit={submit} noValidate>
                <h2><b>2</b>paste your post link</h2>
                <input type="url" inputMode="url" autoComplete="off" spellCheck="false" aria-label="your post link" placeholder="x.com/you/status/…" value={link} onChange={(e) => setLink(e.target.value)} aria-invalid={Boolean(error)} aria-describedby="wrong" />
                <label><input type="checkbox" checked={paid} onChange={(e) => setPaid(e.target.checked)} />i turned on paid partnership</label>
                <p className="wrong" id="wrong" role="alert">{error && (SAY[error] ?? SAY.failed)(seat?.tag)}</p>
                <button type="submit" className="gbtn" disabled={busy || !seat}>{busy ? 'reading your post…' : 'show my code'}</button>
              </form>
            </>
          )}
          {seat?.state === 'given' && <Given code={seat.code} />}
          {seat?.state === 'gone' && (
            <div className="deal blue">
              <h2>all the free keys are gone.</h2>
              <p>you can still use abble for 7 days free, no account.</p>
              <a className="gbtn" href="/#install"><AppleMark size={18} />install free</a>
            </div>
          )}
          {seat?.state === 'off' && (
            <div className="deal">
              <h2>this key was turned off.</h2>
              <p>if that’s wrong, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
            </div>
          )}
          <p className="fine">one per person. works once. use it by 30 dec, 11:59&nbsp;pm india&nbsp;time. needs {SITE.needs.toLowerCase()}.</p>
        </div>
      </div>
    </>
  );
}
