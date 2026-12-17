'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import AppleMark from '@/components/ui/applemark';
import Cut from '@/components/ui/cut';
import Hunt from '@/components/ui/hunt';
import Offer from '@/components/ui/offer';
import { cue } from '@/lib/sounds';

const STORY = [
  ['idle', 1000], ['talk', 2900], ['send', 700], ['work', 2600],
  ['stuck', 2600], ['ask', 1700], ['press', 450], ['resume', 1900], ['shipped', 2600],
];
const HANDOFF = `mailto:?subject=${encodeURIComponent('abble for my Mac')}&body=${encodeURIComponent('https://abble.si/download')}`;
const AT = Object.fromEntries(STORY.map(([k], i) => [k, i]));
const SOUND = { talk: 'pop', send: 'bottle', ask: 'glass', press: 'click', shipped: 'purr' };
const TIP = {
  idle: ['fn', 'hold fn and ask Claude'],
  talk: ['fn', 'listening…'],
  send: ['fn', 'let go, and it sends'],
  work: ['cl', 'Claude gets to work'],
  stuck: ['cl', 'meanwhile, Claude gets stuck'],
  ask: ['ptr', 'abble brings it to the notch'],
  press: ['ptr', 'abble brings it to the notch'],
  resume: ['cl', 'one click, and Claude carries on'],
  shipped: ['cl', 'done. you never switched windows'],
};

const SAID = 'Build the orders service for shop-api, add tests, and open a PR.';

const CROP = {
  ask: { src: '/panels/question.png', w: 1240, h: 840, x: 161, y: 14, cw: 918, ch: 723, r: 68 },
  listen: { src: '/notch/talk.png', w: 1240, h: 256, x: 324, y: 0, cw: 592, ch: 76, r: 18 },
};

function Panel({ c, show, className, children }) {
  return (
    <Cut {...c} alt="" sizes="(max-width: 734px) 92vw, 640px" className={`${className}${show ? ' show' : ''}`}>
      {children}
    </Cut>
  );
}

function Words({ text, run, done }) {
  const words = text.split(' ');
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) { setN(done ? words.length : 0); return undefined; }
    let k = 0;
    setN(0);
    const id = setInterval(() => { k += 1; setN(k); if (k >= words.length) clearInterval(id); }, 200);
    return () => clearInterval(id);
  }, [run, done, text, words.length]);
  return <>{words.slice(0, n).join(' ')}</>;
}

const Dots = () => <span className="dots"><i /><i /><i /></span>;

const LINES = [
  ['abble pings you when', 'your ', 'agent', ' needs you.'],
  ['hold fn and talk,', 'abble ', 'types', ' for you.'],
];

function Lines() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % LINES.length), 3400);
    return () => clearInterval(id);
  }, []);
  const last = (i + LINES.length - 1) % LINES.length;
  return (
    <span className="lines" aria-hidden="true">
      {LINES.map(([a, b, c, d], k) => (
        <span key={c} className={k === i ? 'on' : k === last ? 'off' : ''}>{a}<br />{b}<em>{c}</em>{d}</span>
      ))}
    </span>
  );
}
const Svg = ({ d, size = 18, fill = false }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d={d} fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const P = {
  chat: 'M4 5h16v11H9l-5 4z',
  plus: 'M12 5v14M5 12h14',
  up: 'M12 19V5M6 11l6-6 6 6',
  click: 'M6 3v16.5l4.4-4 2.9 6.6 2.9-1.3-2.9-6.5H19z',
  side: 'M4 5.5h16v13H4zM9.5 5.5v13',
  folder: 'M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z',
  tune: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
  clock: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 7.5V12l3 2',
  vol: 'M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11',
  mute: 'M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9.5l5 5M21 9.5l-5 5',
};

function Wait() {
  const [sec, setSec] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSec((v) => Math.min(v + 5, 599)), 80);
    return () => clearInterval(id);
  }, []);
  return <>{Math.floor(sec / 60)}:{String(sec % 60).padStart(2, '0')}</>;
}

const Mark = ({ size }) => <img src="/apps/claude.png" alt="" width={size} height={size} />;

function Claude({ has, is }) {
  const thread = has('work');
  const working = (thread && !has('stuck')) || is('resume');
  let text = <span className="ph">Reply to Claude…</span>;
  if (!thread) text = <><span className="caret" /><span className="ph">How can I help you today?</span></>;
  if (is('talk', 'send')) text = <><Words text={SAID} run={is('talk')} done={is('send')} />{is('talk') && <span className="caret" />}</>;

  return (
    <div className="win cl">
      <div className="cl-top">
        <Dots />
        <span className="cl-toggle"><Svg d={P.side} size={16} /></span>
        <span className="cl-title">{thread ? 'Orders service' : ''}</span>
      </div>
      <div className="cl-body">
        <aside className="cl-side">
          <p className="cl-brand">Claude</p>
          <p className="cl-new"><b><Svg d={P.plus} size={12} /></b>New chat</p>
          <p><Svg d={P.chat} size={15} />Chats</p>
          <p><Svg d={P.folder} size={15} />Projects</p>
          <p className="cl-sec">Recents</p>
          <p className={thread ? 'now' : ''}>Orders service</p>
          <p>Flaky login test</p>
          <p>Launch checklist</p>
          <div className="cl-me"><i>A</i><span>Alex<small>Max plan</small></span></div>
        </aside>
        <div className={`cl-main${thread ? ' thread' : ''}`}>
          {thread ? (
            <div className="cl-thread">
              <p className="cl-you">{SAID}</p>
              <p className="cl-act" style={{ '--d': '0.3s' }}><i /><b>Read</b><code>src/routes/orders.ts</code></p>
              <p className="cl-act" style={{ '--d': '1.3s' }}><i /><b>Write</b><code>src/orders/service.ts</code><em>+142</em></p>
              {has('stuck') && (
                <div className="cl-q">
                  <p>Which database should the orders service use?</p>
                  {has('resume')
                    ? <span className="cl-ok">Postgres · answered from the notch</span>
                    : <span className="cl-wait"><i />waiting for you · <Wait /></span>}
                </div>
              )}
              {has('resume') && <p className="cl-act" style={{ '--d': '0.6s' }}><i /><b>Bash</b><code>npm test</code><em className="ok">14 passed</em></p>}
              {has('shipped') && <p className="cl-act done"><i /><b>Opened</b><code>PR #128</code><em>ready for review</em></p>}
              {working && <p className="cl-status" style={{ '--d': '0.2s' }}><Mark size={18} />Working…</p>}
            </div>
          ) : (
            <h4><Mark size={36} />Good afternoon, Alex</h4>
          )}
          <div className={`cl-box${is('talk') ? ' live' : ''}`}>
            <p>{text}</p>
            <div className="cl-row">
              <span><Svg d={P.plus} size={17} /><Svg d={P.tune} size={17} /><Svg d={P.clock} size={17} /></span>
              <b className={`${is('talk', 'send') ? 'on' : ''}${is('send') ? ' go' : ''}`}><Svg d={P.up} size={15} /></b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero({ note }) {
  const [p, setP] = useState(0);
  const [sound, setSound] = useState(false);
  const wrap = useRef(null);
  const stage = useRef(null);
  const audio = useRef(null);
  const live = useRef({ sound: false, seen: true });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(AT.ask); return undefined; }
    const id = setTimeout(() => setP((n) => (n + 1) % STORY.length), STORY[p][1]);
    return () => clearTimeout(id);
  }, [p]);

  useEffect(() => {
    const name = SOUND[STORY[p][0]];
    if (name && audio.current && live.current.sound && live.current.seen && !document.hidden) cue(audio.current, name);
  }, [p]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { live.current.seen = e.isIntersecting; });
    io.observe(stage.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        el.style.setProperty('--my', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener('pointermove', move);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const toggle = () => {
    const on = !sound;
    if (on) {
      audio.current ??= new (window.AudioContext || window.webkitAudioContext)();
      audio.current.resume();
      setP(0);
    }
    live.current.sound = on;
    setSound(on);
  };

  const name = STORY[p][0];
  const has = (k) => p >= AT[k];
  const is = (...ks) => ks.includes(name);
  const [key, tip] = TIP[name];
  const down = is('talk', 'press');
  let cap = <Svg d={P.click} size={17} fill />;
  if (key === 'fn') cap = 'fn';
  if (key === 'cl') cap = <Mark size={22} />;

  return (
    <section className="hero2">
      <div className="hero2-text">
        <Offer />
        <h1>
          <span className="sr">abble pings you when your agent needs you, and types for you when you hold fn and talk.</span>
          <Lines />
        </h1>
        <div className="cta2">
          <a className="gbtn" href="/download"><AppleMark size={20} />download</a>
          <a className="gbtn white" href="#how">see how it works</a>
        </div>
        <a className="handoff" href={HANDOFF}>on your phone? email abble to your Mac</a>
        <p className="note">{note}. macOS 26 or later.</p>
        <Hunt />
      </div>

      <div className="stage-wrap" ref={wrap}>
        <div className="icons" aria-hidden="true">
          <span className="ic" style={{ '--l': 88, '--t': -30, '--s': 86, '--d': 1.5, '--f': 6, '--glow': 'rgba(255, 184, 0, 0.3)' }}>
            <img src="/mascot.png" alt="" width="86" height="86" />
          </span>
        </div>

        <div ref={stage} className={`stage p-${name}`} role="img" aria-label="One afternoon with abble. You hold fn and ask Claude to build the orders service, and it starts working. Claude gets stuck on which database to use, and the question appears in the notch, so one click answers it and Claude carries on, while you never leave what you were watching.">
          <Image src="/sky/stage.webp" alt="" fill unoptimized preload className="backdrop" />
          <div aria-hidden="true">
            <Claude has={has} is={is} />

            <div className="hw-notch" />
            <Panel c={CROP.listen} className="h-small" show={is('talk')} />
            <Panel c={CROP.ask} className="h-ask" show={is('ask', 'press')}>
              <i className={`h-press${is('press') ? ' on' : ''}`} />
            </Panel>

            <span className={`ptr${is('ask', 'press') ? ' on' : ''}${is('press') ? ' down' : ''}`} />

            <div className={`fnkey${down ? ' down' : ''}`}>
              <kbd>{cap}</kbd>
              <span>{tip}</span>
            </div>
          </div>
        </div>

        <button type="button" className={`snd${sound ? ' on' : ''}${is('ask', 'press') ? ' hide' : ''}`} onClick={toggle} aria-pressed={sound}>
          <Svg d={sound ? P.vol : P.mute} size={16} />
          <span>{sound ? 'sound on' : 'play with sound'}</span>
        </button>
      </div>
    </section>
  );
}
