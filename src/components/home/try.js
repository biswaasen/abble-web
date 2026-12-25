'use client';

import { useEffect, useRef, useState } from 'react';
import AppleMark from '@/components/ui/applemark';
import Scene from '@/components/ui/scene';
import { AGENTS } from '@/lib/agents';
import { track } from '@/lib/track';

const [CLAUDE, GROK] = AGENTS;

const ASKS = [
  { who: CLAUDE, title: 'install dependencies', code: 'npm install --save-dev vitest', picks: ['allow', 'allow for session', 'deny'], say: 'allow' },
  { who: GROK, title: 'which database should i use?', picks: ['postgres', 'sqlite'], say: 'postgres' },
  { who: CLAUDE, title: 'the plan is ready', code: 'add dark mode, in 3 steps', picks: ['go ahead', 'keep planning'], say: 'go ahead, but keep the old colors' },
];

const STEP = 190;

export default function Try({ price }) {
  const [at, setAt] = useState(0);
  const [heard, setHeard] = useState(null);
  const [answer, setAnswer] = useState(null);
  const [short, setShort] = useState(false);
  const timer = useRef(0);
  const ask = ASKS[at];
  const words = ask?.say.split(' ') ?? [];
  const holding = heard !== null;

  useEffect(() => () => clearTimeout(timer.current), []);

  const next = (said) => {
    clearTimeout(timer.current);
    setHeard(null);
    setShort(false);
    setAnswer(said);
    timer.current = setTimeout(() => {
      setAnswer(null);
      setAt(at + 1);
      if (at + 1 === ASKS.length) track('Demo Finished');
    }, 1100);
  };

  const press = () => {
    if (holding || answer) return;
    if (!ask) {
      setAt(0);
      return;
    }
    setShort(false);
    setHeard(0);
    const listen = (n) => {
      timer.current = setTimeout(() => {
        setHeard(n);
        if (n < words.length) listen(n + 1);
      }, STEP);
    };
    listen(1);
  };

  const release = () => {
    if (!holding) return;
    if (heard === words.length) {
      next(ask.say);
      return;
    }
    clearTimeout(timer.current);
    setHeard(null);
    setShort(true);
  };

  const key = (go) => (e) => {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    e.preventDefault();
    if (!e.repeat) go();
  };

  let tip = 'press and hold';
  if (holding) tip = heard === words.length ? 'now let go' : 'keep holding';
  else if (short) tip = 'hold it a little longer';
  else if (!ask) tip = 'play it again';

  return (
    <section className="try air" id="claude-code">
      <h2 className="sh">hold it. <em>say it.</em> done.</h2>
      <div className="try-stage">
        <div className="panel">
          <p className="panel-top"><img src="/mascot96.png" alt="" width="26" height="26" /><span className={holding ? 'bars on' : 'bars'} aria-hidden="true"><i /><i /><i /><i /><i /></span></p>
          <div className="card" key={at} aria-live="polite">
            {ask ? (
              <>
                <p className="card-who"><img src={ask.who.logo} alt="" width="28" height="28" />{ask.who.name.toLowerCase()}<span className="count">{at + 1} of {ASKS.length}</span></p>
                <h3>{ask.title}</h3>
                {ask.code && <code className="line">{ask.code}</code>}
                <div className="acts">
                  {answer || holding ? (
                    <p className="said">{answer ? <>✓ {answer}</> : <>{words.slice(0, heard).join(' ')}<i className="caret" /></>}</p>
                  ) : (
                    ask.picks.map((pick, i) => <button type="button" key={pick} className={i ? 'act' : 'act white'} onClick={() => next(pick)}>{pick}</button>)
                  )}
                </div>
              </>
            ) : (
              <>
                <p className="card-who"><img src="/mascot96.png" alt="" width="28" height="28" />abble</p>
                <h3>that’s all there is to it.</h3>
                <div className="acts">
                  <a className="act white" href="/#install"><AppleMark size={18} />install free</a>
                  <a className="act" href="/buy">buy · {price}</a>
                </div>
              </>
            )}
          </div>
        </div>
        <p className="tip" aria-hidden="true">{tip}</p>
        <button
          type="button"
          className={holding ? 'fn down' : 'fn'}
          aria-label={`fn key: ${tip}`}
          onPointerDown={press}
          onPointerUp={release}
          onPointerLeave={release}
          onPointerCancel={release}
          onKeyDown={key(press)}
          onKeyUp={key(release)}
          onBlur={release}
          onContextMenu={(e) => e.preventDefault()}
        >
          <span>fn</span>
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 2.6 4 5.6 4 9s-1 6.4-4 9c-3-2.6-4-5.6-4-9s1-6.4 4-9" /></svg>
        </button>
      </div>
      <Scene name="field" />
    </section>
  );
}
