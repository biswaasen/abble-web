'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { SITE } from '@/lib/site';
import { source, track } from '@/lib/track';

const USES = ['coding', 'writing', 'work stuff', 'everything'];
const EMPTY = 'type your email first';
const WRONG = 'that email looks off, check it once?';
const FAILED = 'that didn\u2019t go through. try again in a sec?';
const SHARE = `https://x.com/intent/post?text=${encodeURIComponent('claude writes a lot. this thing reads it and just tells you. joined the waitlist.\nhttps://abble.si/?ref=waitlist')}`;

async function send(body) {
  const response = await fetch(`${SITE.api}/waitlist`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(12000),
  }).catch(() => null);
  return response?.status ?? 0;
}

export default function Join({ place }) {
  const id = useId();
  const box = useRef(null);
  const done = useRef(null);
  const email = useRef('');
  const [stage, setStage] = useState('open');
  const [error, setError] = useState('');

  const joined = !['open', 'sending'].includes(stage);
  const answered = stage === 'answered';

  useEffect(() => {
    if (joined) done.current.focus({ preventScroll: true });
  }, [joined, answered]);

  const join = async (e) => {
    e.preventDefault();
    if (stage !== 'open') return;
    const form = new FormData(e.currentTarget);
    const typed = form.get('email').trim();
    const fail = (words) => {
      setStage('open');
      setError(words);
      box.current.focus({ preventScroll: true });
    };
    if (!typed) return fail(EMPTY);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(typed)) return fail(WRONG);
    setError('');
    setStage('sending');
    const status = await send({ email: typed, source, trap: form.get('company') });
    if (status === 400) return fail(WRONG);
    if (status !== 200) return fail(FAILED);
    email.current = typed;
    setStage('joined');
    track('Waitlist Joined', { place, source });
  };

  const answer = async (use) => {
    if (stage !== 'joined') return;
    setError('');
    setStage('answering');
    if ((await send({ email: email.current, use })) !== 200) {
      setStage('joined');
      setError(FAILED);
      return;
    }
    setStage('answered');
    track('Waitlist Answered', { use });
  };

  return (
    <div className={joined ? 'join joined mp-no-track' : 'join mp-no-track'}>
      <div className="stack">
        <form className="entry" method="post" noValidate onSubmit={join} inert={joined}>
          <label className="unseen" htmlFor={id}>your email</label>
          <input
            id={id}
            ref={box}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="your email"
            maxLength={254}
            readOnly={stage === 'sending'}
            aria-invalid={Boolean(error) && !joined}
            aria-describedby={`${id}-note`}
          />
          <div className="unseen" aria-hidden="true">
            <input name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <button type="submit" className="gbtn" aria-disabled={stage === 'sending'}>{stage === 'sending' ? 'adding you...' : 'join the waitlist'}</button>
        </form>
        <p className="in" ref={done} tabIndex={-1} inert={!joined}>you&rsquo;re in 🙌</p>
      </div>
      <p className="join-note" id={`${id}-note`}>
        <span role="alert">{error}</span>
        {!error && (joined ? 'i\u2019ll email you when it\u2019s your turn. biswa' : 'i\u2019ll only email you about abble.')}
      </p>
      <div className="next" inert={!joined}>
        <div className="stack">
          <div className="question" role="group" aria-labelledby={`${id}-question`} inert={answered}>
            <p id={`${id}-question`}>what do you use claude for most?</p>
            <div>{USES.map((use) => <button key={use} type="button" onClick={() => answer(use)}>{use}</button>)}</div>
          </div>
          <p className="thanks" role="status">{answered && 'got it, thanks.'}</p>
        </div>
        <a href={SHARE} target="_blank" rel="noopener">tell a friend who never reads claude either</a>
      </div>
    </div>
  );
}
