'use client';

import { useEffect, useRef, useState } from 'react';
import Follow from '@/components/free/follow';
import Given from '@/components/free/given';
import AppleMark from '@/components/ui/applemark';
import Scene from '@/components/ui/scene';
import { SITE } from '@/lib/site';
import { track } from '@/lib/track';

const compose = `https://x.com/intent/post?text=${encodeURIComponent("\n\ni'm getting a free abble key for this post. https://abble.si/?utm_source=x&utm_medium=freekey")}`;

const SAY = {
  link: 'that isn’t a link to a post. open your post on x, copy its link and paste it here.',
  missing: 'i can’t find that post. check that it’s public and not deleted.',
  abble: 'that post doesn’t mention abble. add the word and try again.',
  long: 'x cuts long posts, so i can’t see all of it. put the word abble near the top, then try again.',
  claimed: 'that post or x account already got a key. it’s one per person.',
  many: 'that’s a lot of tries. try again in an hour.',
  x: 'x isn’t answering, try again in a minute',
  cookie: 'i lost track of you. turn on cookies, then load this page again.',
  failed: 'something went wrong. try again in a minute.',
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
  const [step, setStep] = useState('post');
  const [link, setLink] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const sending = useRef(false);

  useEffect(() => {
    call().then((next) => {
      if (!next.state) return setError(next.error);
      setSeat(next);
      if (next.state === 'given') setStep(localStorage.getItem('followed') ? 'given' : 'follow');
      else if (next.state !== 'open') setStep(next.state);
    });
  }, []);

  const send = async (text) => {
    if (sending.current || !text.trim()) return;
    sending.current = true;
    setBusy(true);
    setError(null);
    track('Free Key Asked');
    const { fresh, ...next } = await call({ link: text });
    if (fresh) track('Free Key Given');
    if (next.state) {
      setSeat(next);
      if (next.state !== 'open') setStep(next.state === 'given' ? 'follow' : next.state);
    } else {
      setError(next.error);
    }
    sending.current = false;
    setBusy(false);
  };

  useEffect(() => {
    if (step !== 'paste') return;
    const paste = (e) => {
      const text = e.clipboardData?.getData('text').trim();
      if (!text) return;
      e.preventDefault();
      setLink(text);
      send(text);
    };
    document.addEventListener('paste', paste);
    return () => document.removeEventListener('paste', paste);
  }, [step]);

  const place = ['post', 'paste', 'follow', 'given'].indexOf(step);

  return (
    <div className="monitor">
      <div className="stage" aria-live="polite">
        <div className="bar" aria-hidden="true">
          <img src="/mascot96.png" alt="" />
          {place >= 0 && <div>{[0, 1, 2, 3].map((n) => <i key={n} className={n <= place ? 'on' : undefined} />)}</div>}
        </div>

        {step === 'post' && (
          <div className="step" key="post">
            <h2>write a post about abble.</h2>
            <p>say anything, good or bad.<br />turn on paid partnership, x asks for it.</p>
            <a className="gbtn" href={compose} target="_blank" rel="noopener" onClick={() => { track('Post Started'); setStep('paste'); }}>write my post<span className="go" aria-hidden="true">→</span></a>
            <button type="button" className="skip" onClick={() => setStep('paste')}>i already posted</button>
          </div>
        )}

        {step === 'paste' && (
          <form className="step" key="paste" noValidate onSubmit={(e) => { e.preventDefault(); send(link); }}>
            <h2>paste your post link.</h2>
            <div className="field">
              <input type="url" inputMode="url" autoComplete="off" spellCheck="false" aria-label="your post link" placeholder="x.com/you/status/…" value={link} onChange={(e) => setLink(e.target.value)} aria-invalid={Boolean(error)} aria-describedby="say" />
              <button type="submit" disabled={busy || !link.trim()} aria-label="check my post">→</button>
            </div>
            <p id="say" role="alert">{busy ? 'reading your post…' : error ? (SAY[error] ?? SAY.failed) : 'on x: share, then copy link.'}</p>
            <button type="button" className="skip" onClick={() => { setError(null); setStep('post'); }}>back</button>
          </form>
        )}

        {step === 'follow' && <Follow done={() => { localStorage.setItem('followed', '1'); setStep('given'); }} />}

        {step === 'given' && <Given code={seat.code} />}

        {step === 'gone' && (
          <div className="step">
            <h2>all the free keys are gone.</h2>
            <p>you can still use abble for 7 days free, no account.</p>
            <a className="gbtn" href="/#install"><AppleMark size={18} />install free</a>
          </div>
        )}

        {step === 'off' && (
          <div className="step">
            <h2>this key was turned off.</h2>
            <p>if that’s wrong, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
          </div>
        )}
      </div>
      <Scene name="film" small="free" eager />
    </div>
  );
}
