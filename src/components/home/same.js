'use client';

import { useEffect, useRef, useState } from 'react';

const ANSWERS = {
  english: [
    ['checkout works, people can pay now. but there\u2019s'],
    ['no refund button yet', true],
    [', and'],
    ['no real card was tried', true],
    ['. do those two before you put it live.'],
  ],
  hinglish: [
    ['checkout ho gaya, log pay kar sakte hain. but'],
    ['refund ka button abhi nahi hai', true],
    [', aur'],
    ['real card se try nahi kiya', true],
    ['. live karne se pehle ye do kar lo.'],
  ],
};

function Words({ parts }) {
  let at = 0;
  return parts.map(([text, bold], i) => {
    const first = at;
    const words = text.split(' ').map((word, n) => {
      const delay = { transitionDelay: `${at++ * 90}ms` };
      return <span key={n}>{n > 0 && ' '}<span className="word" style={delay}>{word}</span></span>;
    });
    const gap = i > 0 && !/^[.,]/.test(text) && ' ';
    return <span key={i}>{gap}{bold ? <strong className="mark" style={{ transitionDelay: `${first * 90}ms` }}>{words}</strong> : words}</span>;
  });
}

export default function Same() {
  const card = useRef(null);
  const [tongue, setTongue] = useState('english');
  const [read, setRead] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (card.current.getBoundingClientRect().top < window.innerHeight) return undefined;
    setRead(false);
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setRead(true);
      watch.disconnect();
    }, { threshold: 0.6 });
    watch.observe(card.current);
    return () => watch.disconnect();
  }, []);

  return (
    <section className="part">
      <div className="wrap">
        <h2 className="sh">same answer. <em>less reading.</em></h2>
        <div className="same">
          <figure className="wrote">
            <figcaption>claude wrote</figcaption>
            <p>I&rsquo;ve completed the checkout integration. The payment intent is created server side and confirmed on the client, with the order row moving from pending to paid through the webhook handler. I also refactored the session helper so the cart hydrates before the payment element mounts. There is currently no refund flow; the admin view does not expose a refund action. Verification was done with Stripe test cards only, and no live charge was attempted. All 14 unit tests pass.</p>
          </figure>
          <figure className={read ? 'says read' : 'says'} ref={card}>
            <figcaption>
              <img src="/mascot96.png" alt="" width="36" height="36" />
              abble says
              <span className="tongue" role="group" aria-label="language">
                {Object.keys(ANSWERS).map((name) => (
                  <button key={name} type="button" aria-pressed={tongue === name} onClick={() => setTongue(name)}>{name}</button>
                ))}
              </span>
            </figcaption>
            <p key={tongue} lang={tongue === 'hinglish' ? 'hi-Latn' : undefined}><Words parts={ANSWERS[tongue]} /></p>
          </figure>
        </div>
        <p className="small">an example, made for this page.</p>
      </div>
    </section>
  );
}
