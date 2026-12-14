'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import AppleMark from '@/components/ui/applemark';
import Cut from '@/components/ui/cut';
import Hunt from '@/components/ui/hunt';
import Offer from '@/components/ui/offer';
import { PRICE } from '@/lib/pricing';
import { cue } from '@/lib/sounds';

const STORY = [
  ['idle', 1000], ['talk', 2900], ['send', 700], ['work', 2600],
  ['meet', 1500], ['tap1', 170], ['tap0', 130], ['tap2', 170], ['rec', 1700],
  ['stuck', 2600], ['ask', 1700], ['press', 450], ['resume', 1900], ['shipped', 1700],
  ['stop1', 170], ['stop0', 130], ['stop2', 170], ['end', 1100],
  ['panel', 1300], ['grab', 500], ['fly', 1100], ['drop', 700], ['type', 2000], ['go', 2600],
];
const HANDOFF = `mailto:?subject=${encodeURIComponent('abble for my Mac')}&body=${encodeURIComponent('https://abble.si/download')}`;
const AT = Object.fromEntries(STORY.map(([k], i) => [k, i]));
const SOUND = { talk: 'pop', send: 'bottle', tap2: 'pop', ask: 'glass', press: 'click', shipped: 'purr', stop2: 'bottle', panel: 'purr', drop: 'blow', type: 'pop', go: 'bottle' };
const TAP = ['fn', 'press fn twice to record'];
const STOP = ['fn', 'press fn twice again to stop'];
const DRAG = ['ptr', 'drag the call into Claude'];
const TIP = {
  idle: ['fn', 'hold fn and ask Claude'],
  talk: ['fn', 'listening…'],
  send: ['fn', 'let go, and it sends'],
  work: ['cl', 'Claude gets to work'],
  meet: ['fn', '5 pm. time for a call'],
  tap1: TAP, tap0: TAP, tap2: TAP,
  rec: ['fn', 'recording. no bot joins the call.'],
  stuck: ['cl', 'meanwhile, Claude gets stuck'],
  ask: ['ptr', 'abble brings it to the notch'],
  press: ['ptr', 'abble brings it to the notch'],
  resume: ['cl', 'one click, and Claude carries on'],
  shipped: ['cl', 'and you never left the call'],
  stop1: STOP, stop0: STOP, stop2: STOP,
  end: ['fn', 'the transcript is ready'],
  panel: DRAG, grab: DRAG, fly: DRAG, drop: DRAG,
  type: ['fn', 'hold fn: write the follow-ups'],
  go: ['cl', 'Claude has the whole call'],
};

const SAID = 'Build the orders service for shop-api, add tests, and open a PR.';
const ASKED = 'Write the follow-ups from this call';

const CROP = {
  ask: { src: '/panels/question.png', w: 1240, h: 840, x: 161, y: 14, cw: 918, ch: 723, r: 68 },
  meet: { src: '/panels/call.png', w: 1240, h: 726, x: 161, y: 14, cw: 918, ch: 609, r: 68 },
  listen: { src: '/notch/talk.png', w: 1240, h: 256, x: 324, y: 0, cw: 592, ch: 76, r: 18 },
  rec: { src: '/notch/rec.png', w: 1240, h: 256, x: 284, y: 0, cw: 672, ch: 76, r: 18 },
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
  ['press fn twice,', 'abble ', 'records', ' the call.'],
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
  mic: 'M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v3.5',
  cam: 'M3.5 7.5A1.5 1.5 0 0 1 5 6h9a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 14 18H5a1.5 1.5 0 0 1-1.5-1.5zM15.5 10.5l5-3v9l-5-3',
  cc: 'M3.5 6.5h17v11h-17zM10 11a2 2 0 1 0 0 2M16 11a2 2 0 1 0 0 2',
  hand: 'M8 13V6.5a1.5 1.5 0 0 1 3 0V11M11 10V5a1.5 1.5 0 0 1 3 0v5M14 10V6.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-.5a6 6 0 0 1-5-2.7L4 14.5a1.5 1.5 0 0 1 2.4-1.8L8 14.5',
  share: 'M3.5 5.5h17v11h-17zM12 13.5v-5M9.5 11 12 8.5l2.5 2.5M8 20h8',
  more: 'M12 6h.01M12 12h.01M12 18h.01',
  end: 'M3 13.5c5-5 13-5 18 0l-2.5 2.5-3-1.5v-2.5a10 10 0 0 0-7 0v2.5l-3 1.5z',
  info: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 11v5M12 8h.01',
  people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.5M17.5 14.5A5 5 0 0 1 20.5 19',
  chat: 'M4 5h16v11H9l-5 4z',
  plus: 'M12 5v14M5 12h14',
  up: 'M12 19V5M6 11l6-6 6 6',
  file: 'M7 3.5h7l4 4v13H7zM14 3.5v4h4M9.5 12h6M9.5 15.5h6',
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
const Chip = ({ className = 'cl-file' }) => <span className={className}><Svg d={P.file} size={16} /><span><b>launch roadmap · transcript</b><small>34 min call</small></span></span>;

function Claude({ has, is }) {
  const thread = has('work');
  const working = (thread && !has('stuck')) || is('resume');
  let text = <span className="ph">Reply to Claude…</span>;
  if (!thread) text = <><span className="caret" /><span className="ph">How can I help you today?</span></>;
  if (is('talk', 'send')) text = <><Words text={SAID} run={is('talk')} done={is('send')} />{is('talk') && <span className="caret" />}</>;
  if (is('drop')) text = <><span className="caret" /><span className="ph">Reply to Claude…</span></>;
  if (is('type')) text = <><Words text={ASKED} run done={false} /><span className="caret" /></>;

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
              {has('go') && <div className="cl-you two"><Chip /><p>{ASKED}</p></div>}
              {has('go') && <p className="cl-status" style={{ '--d': '0.5s' }}><Mark size={18} />Thinking…</p>}
            </div>
          ) : (
            <h4><Mark size={36} />Good afternoon, Alex</h4>
          )}
          <div className={`cl-box${is('talk', 'type') ? ' live' : ''}${is('fly') ? ' hover' : ''}`}>
            {is('drop', 'type') && <Chip />}
            <p>{text}</p>
            <div className="cl-row">
              <span><Svg d={P.plus} size={17} /><Svg d={P.tune} size={17} /><Svg d={P.clock} size={17} /></span>
              <b className={`${is('talk', 'send', 'drop', 'type') ? 'on' : ''}${is('send') ? ' go' : ''}`}><Svg d={P.up} size={15} /></b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const PEOPLE = [['Maya', '0s'], ['Sam', '-4s'], ['Jordan', ''], ['You', '-2s']];
function Meet({ on }) {
  return (
    <div className={`win gm${on ? ' on' : ''}`}>
      <div className="gm-top"><Dots /><span className="gm-title">launch roadmap</span></div>
      <div className="gm-body">
        <div className="gm-grid">
          {PEOPLE.map(([name, talk]) => (
            <figure key={name} className={`gm-tile${talk ? ' talks' : ''}`} style={talk ? { '--talk': talk } : undefined}>
              <span className="gm-av"><img src={`/people/${name.toLowerCase()}.png`} alt="" width="80" height="80" /></span>
              <figcaption>{name}</figcaption>
              {talk ? <span className="gm-talk"><i /><i /><i /></span> : <span className="gm-muted"><Svg d={P.mic} size={13} /></span>}
            </figure>
          ))}
        </div>
        <div className="gm-bar">
          <span className="gm-time">5:02 PM | launch roadmap</span>
          <span className="gm-ctl">
            <i><Svg d={P.mic} /></i><i><Svg d={P.cam} /></i><i><Svg d={P.cc} /></i><i><Svg d={P.hand} /></i><i><Svg d={P.share} /></i><i><Svg d={P.more} /></i>
            <i className="gm-end"><Svg d={P.end} fill /></i>
          </span>
          <span className="gm-side"><Svg d={P.info} /><Svg d={P.people} /><Svg d={P.chat} /></span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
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
  const meet = has('meet') && !has('end');
  const [key, tip] = TIP[name];
  const down = is('talk', 'tap1', 'tap2', 'stop1', 'stop2', 'press', 'grab', 'type');
  let cap = <Svg d={P.click} size={17} fill />;
  if (key === 'fn') cap = 'fn';
  if (key === 'cl') cap = <Mark size={22} />;

  return (
    <section className="hero2">
      <div className="hero2-text">
        <Offer href="#free" />
        <h1>
          <span className="sr">keep watching YouTube. abble pings you when your agent needs you, types for you when you hold fn and talk, and records the call when you press fn twice.</span>
          <span className="first" aria-hidden="true">keep watching <em className="red">YouTube</em>.</span>
          <Lines />
        </h1>
        <div className="cta2">
          <a className="gbtn" href="/download"><AppleMark size={20} />download</a>
          <a className="gbtn white" href="#how">see how it works</a>
        </div>
        <a className="handoff" href={HANDOFF}>on your phone? email abble to your Mac</a>
        <p className="note">free for 7 days, then {PRICE} a month. macOS 26 or later.</p>
        <Hunt />
      </div>

      <div className="stage-wrap" ref={wrap}>
        <div className="icons" aria-hidden="true">
          <span className="ic" style={{ '--l': 88, '--t': -30, '--s': 86, '--d': 1.5, '--f': 6, '--glow': 'rgba(255, 184, 0, 0.3)' }}>
            <img src="/mascot.png" alt="" width="86" height="86" />
          </span>
        </div>

        <div ref={stage} className={`stage p-${name}${meet ? ' lay-meet' : ''}`} role="img" aria-label="One afternoon with abble. You hold fn and ask Claude to build the orders service, and it starts working. At 5 pm you join a call and press fn twice to record it, with no bot in the call. Claude gets stuck on which database to use, and the question appears in the notch, so one click answers it and Claude carries on while you stay in the call. When the call ends, you drag the transcript from the notch into Claude and ask it to write the follow-ups.">
          <Image src="/sky/stage.webp" alt="" fill unoptimized preload className="wall" />
          <div aria-hidden="true">
            <Claude has={has} is={is} />
            <Meet on={meet} />

            <div className="hw-notch" />
            <Panel c={CROP.listen} className="h-small" show={is('talk', 'type')} />
            <Panel c={CROP.rec} className="h-small" show={(has('tap2') && !has('ask')) || (has('resume') && !has('stop2'))} />
            <Panel c={CROP.ask} className="h-ask" show={is('ask', 'press')}>
              <i className={`h-press${is('press') ? ' on' : ''}`} />
            </Panel>
            <Panel c={CROP.meet} className="h-meet" show={is('panel', 'grab')} />

            <span className={`ptr${is('ask', 'press') ? ' on' : ''}${is('press') ? ' down' : ''}`} />
            <span className={`drag${is('grab', 'fly') ? ' on' : ''}${has('fly') ? ' fly' : ''}`}>
              <Chip className="drag-chip" />
              <span className="ptr on" />
            </span>

            <div className={`fnkey${down ? ' down' : ''}`}>
              <kbd>{cap}</kbd>
              <span>{tip}</span>
            </div>
          </div>
        </div>

        <button type="button" className={`snd${sound ? ' on' : ''}${is('ask', 'press', 'panel', 'grab') ? ' hide' : ''}`} onClick={toggle} aria-pressed={sound}>
          <Svg d={sound ? P.vol : P.mute} size={16} />
          <span>{sound ? 'sound on' : 'play with sound'}</span>
        </button>
      </div>
    </section>
  );
}
