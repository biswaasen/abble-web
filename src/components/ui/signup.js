'use client';

import { useState } from 'react';

export default function Signup({ cta = 'Get early access', source = 'site' }) {
  const [state, setState] = useState({ busy: false, ok: false, msg: '' });

  async function submit(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    setState({ busy: true, ok: false, msg: '' });
    try {
      const r = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source, page: location.pathname }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) setState({ busy: false, ok: true, msg: "You're on the list. We'll email you the download." });
      else setState({ busy: false, ok: false, msg: j.error || 'That didn’t go through. Please try again.' });
    } catch {
      setState({ busy: false, ok: false, msg: 'You look offline. Please try again.' });
    }
  }

  return (
    <>
      <form className="signup" onSubmit={submit}>
        <label htmlFor={`email-${source}`} className="sr">Email</label>
        <input id={`email-${source}`} name="email" type="email" required autoComplete="email" placeholder="you@email.com" disabled={state.ok} />
        <button className="gbtn" type="submit" disabled={state.busy || state.ok}>
          {state.ok ? 'Done' : state.busy ? 'Sending…' : cta}
        </button>
      </form>
      <p className={`signup-msg${state.ok ? ' ok' : ''}`} role="status">{state.msg}</p>
    </>
  );
}
