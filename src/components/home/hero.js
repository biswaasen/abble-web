'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import AppleMark from '@/components/ui/applemark';

const SCENES = [
  { id: 'dictate', key: 'hold fn', text: 'talk, and it types into any app', beats: [900, 4300, 5000], ms: 7000 },
  { id: 'meeting', key: 'press fn twice', text: 'record any call on your mac', beats: [700, 860, 1060, 1220], ms: 5600 },
  { id: 'agents', key: 'one click', text: 'answer claude from the notch', beats: [600, 1900, 2350, 2900], ms: 5200 },
  { id: 'context', key: 'drag the notch', text: 'drop the call into any AI', beats: [700, 1900, 2300, 3500, 4000], ms: 7400 },
];

const SAID = 'yes, it’s ready. i’ll share the link before 5 and walk everyone through it';
const ASKED = 'write the follow-ups from this call';

const ICONS = [
  { app: 'slack', l: -9, t: -40, s: 84, d: 1.2, f: 7, glow: 'rgba(224, 30, 90, 0.38)', ml: -3, mt: -7, on: 'dictate' },
  { app: 'cursor', l: -11, t: 36, s: 92, d: 1.4, f: 9, glow: 'rgba(0, 0, 0, 0.3)', ml: 84, mt: -7 },
  { app: 'claude', l: 98, t: 8, s: 88, d: 1.3, f: 7.5, glow: 'rgba(217, 119, 87, 0.45)', ml: -3, mt: 91, on: 'context' },
  { app: 'terminal', l: 97, t: 74, s: 76, d: 0.9, f: 8.5, glow: 'rgba(0, 0, 0, 0.32)', ml: 84, mt: 91, on: 'agents' },
];

const CROP = {
  ask: { src: '/panels/claude.png', w: 1240, h: 564, x: 161, y: 14, cw: 918, ch: 447, r: 68 },
  meet: { src: '/panels/meeting.png', w: 1240, h: 788, x: 161, y: 14, cw: 918, ch: 671, r: 68 },
  listen: { src: '/notch/listening.png', w: 760, h: 150, x: 84, y: 0, cw: 592, ch: 76, r: 18 },
  rec: { src: '/notch/recording.png', w: 592, h: 76, x: 0, y: 0, cw: 592, ch: 76, r: 18 },
};

function Panel({ c, show, className, children }) {
  return (
    <div className={`cut ${className}${show ? ' show' : ''}`} style={{ '--x': c.x, '--y': c.y, '--cw': c.cw, '--ch': c.ch, '--w': c.w, '--r': c.r }}>
      <Image src={c.src} width={c.w} height={c.h} alt="" sizes="(max-width: 734px) 92vw, 640px" />
      {children}
    </div>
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
const Svg = ({ d, size = 18, fill = false }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d={d} fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const P = {
  home: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z',
  dms: 'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z',
  bell: 'M12 4a5 5 0 0 0-5 5v3.5L5.5 15.5h13L17 12.5V9a5 5 0 0 0-5-5zM10 18.5a2.2 2.2 0 0 0 4 0',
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
};

function Slack({ beat, on }) {
  const sent = beat >= 3;
  return (
    <div className={`win sk${on ? ' on' : ''}`}>
      <div className="win-top sk-top"><Dots /><span className="sk-search">Search shop</span></div>
      <div className="sk-body">
        <nav className="sk-rail">
          <span className="sk-ws">S</span>
          <span className="on"><Svg d={P.home} fill /><small>Home</small></span>
          <span><Svg d={P.dms} /><small>DMs</small></span>
          <span><Svg d={P.bell} /><small>Activity</small></span>
        </nav>
        <aside className="sk-side">
          <p className="sk-team">shop</p>
          <p className="sk-sec">Channels</p>
          <p><i>#</i>general</p>
          <p className="on"><i>#</i>launch</p>
          <p><i>#</i>design</p>
          <p className="sk-sec">Direct messages</p>
          <p><img src="/mock/avatars/maya.jpg" alt="" width="18" height="18" />maya</p>
          <p><img src="/mock/avatars/sam.jpg" alt="" width="18" height="18" />sam</p>
        </aside>
        <main className="sk-main">
          <header className="sk-head"><b># launch</b><span><img src="/mock/avatars/maya.jpg" alt="" width="20" height="20" /><img src="/mock/avatars/sam.jpg" alt="" width="20" height="20" /><img src="/mock/avatars/jordan.jpg" alt="" width="20" height="20" />4</span></header>
          <div className="sk-msgs">
            <p className="sk-day"><span>Today</span></p>
            <div className="sk-msg"><img src="/mock/avatars/sam.jpg" alt="" width="36" height="36" /><div><p className="sk-who"><b>sam</b><time>4:12 PM</time></p><p>pushed the new checkout copy, have a look when you can</p></div></div>
            <div className="sk-msg"><img src="/mock/avatars/maya.jpg" alt="" width="36" height="36" /><div><p className="sk-who"><b>maya</b><time>4:41 PM</time></p><p>is the orders demo still on for 5?</p><span className="sk-react">🙌 2</span></div></div>
            <div className="sk-msg"><img src="/mock/avatars/jordan.jpg" alt="" width="36" height="36" /><div><p className="sk-who"><b>jordan</b><time>4:43 PM</time></p><p>sent the invite to everyone</p></div></div>
            {sent && <div className="sk-msg new"><img src="/mock/avatars/you.jpg" alt="" width="36" height="36" /><div><p className="sk-who"><b>you</b><time>4:46 PM</time></p><p>{SAID}</p></div></div>}
          </div>
          <div className={`sk-compose${beat === 1 || beat === 2 ? ' live' : ''}`}>
            <p>{sent ? <span className="ph">Message #launch</span> : beat === 0 ? <><span className="caret" /><span className="ph">Message #launch</span></> : <><Words text={SAID} run={on && beat === 1} done={beat >= 2} /><span className="caret" /></>}</p>
            <div><i>+</i><i>Aa</i><i>☺</i><i>@</i><b className={beat === 2 ? 'go' : ''}>➤</b></div>
          </div>
        </main>
      </div>
    </div>
  );
}

const MEET = [['maya', 'Maya'], ['sam', 'Sam'], ['jordan', 'Jordan'], ['you', 'You']];
function Meet({ on }) {
  return (
    <div className={`win gm${on ? ' on' : ''}`}>
      <div className="win-top gm-top">
        <Dots />
        <span className="gm-tab"><img src="/apps/meet.svg" alt="" width="16" height="13" />Meet – orders demo</span>
      </div>
      <div className="gm-url"><span>meet.google.com/<em>qpr-xnwd-fht</em></span></div>
      <div className="gm-body">
        <div className="gm-grid">
          {MEET.map(([id, name], k) => (
            <figure key={id} className={`gm-tile t${k}`}>
              <img src={`/mock/calls/${id}.jpg`} alt="" />
              <figcaption>{name}</figcaption>
              {k === 2 && <span className="gm-muted"><Svg d={P.mic} size={13} /></span>}
            </figure>
          ))}
        </div>
        <div className="gm-bar">
          <span className="gm-time">5:02 PM | orders demo</span>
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

function Claude({ beat, on }) {
  return (
    <div className={`win cl${on ? ' on' : ''}`}>
      <div className="win-top cl-top"><Dots /></div>
      <div className="cl-body">
        <aside className="cl-side">
          <p className="cl-brand"><img src="/apps/claude.png" alt="" width="18" height="18" />Claude</p>
          <p className="cl-new"><Svg d={P.plus} size={14} />New chat</p>
          <p className="cl-sec">Recents</p>
          <p>Orders service plan</p>
          <p>Flaky login test</p>
          <p>Launch checklist</p>
        </aside>
        <main className="cl-main">
          <h4><img src="/apps/claude.png" alt="" width="34" height="34" />Good evening</h4>
          <div className={`cl-box${beat >= 3 && beat < 4 ? ' hover' : ''}`}>
            {beat >= 4 && <span className="cl-file"><Svg d={P.file} size={16} /><span><b>orders demo · transcript</b><small>34 min call</small></span></span>}
            <p>{beat >= 5 ? <><Words text={ASKED} run={on && beat === 5} done={false} /><span className="caret" /></> : <span className="ph">How can I help you today?</span>}</p>
            <div className="cl-row"><Svg d={P.plus} size={16} /><b><Svg d={P.up} size={15} /></b></div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function Hero() {
  const [sc, setSc] = useState(0);
  const [beat, setBeat] = useState(0);
  const wrap = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = SCENES[sc];
    if (reduce) { setBeat(s.id === 'agents' ? 1 : s.beats.length); return undefined; }
    setBeat(0);
    const timers = s.beats.map((ms, k) => setTimeout(() => setBeat(k + 1), ms));
    timers.push(setTimeout(() => setSc((n) => (n + 1) % SCENES.length), s.ms));
    return () => timers.forEach(clearTimeout);
  }, [sc]);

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

  const id = SCENES[sc].id;
  const fnDown = (id === 'dictate' && beat === 1) || (id === 'meeting' && (beat === 1 || beat === 3));
  const fnText = id === 'dictate' ? (beat === 1 ? 'listening…' : 'hold fn to talk') : beat >= 4 ? 'recording' : 'press fn twice';

  return (
    <section className="hero2">
      <div className="hero2-text">
        <h1>the fastest way to talk to your <em>agents</em>.</h1>
        <p className="sub">it all runs from the fn key. hold it to dictate, press it twice to record a meeting, and answer your agents from the notch.</p>
        <div className="cta2">
          <div>
            <a className="gbtn" href="/download"><AppleMark size={20} />get early access</a>
            <small>free to try. macOS 26 or later.</small>
          </div>
          <div>
            <a className="gbtn white" href="#how">see how it works</a>
            <small>works with claude code today.</small>
          </div>
        </div>
      </div>

      <div className="stage-wrap" ref={wrap}>
        <div className="icons" aria-hidden="true">
          {ICONS.map((c) => (
            <span
              key={c.app}
              className={`ic keep${c.on === id ? ' on' : ''}`}
              style={{ '--l': c.l, '--t': c.t, '--s': c.s, '--d': c.d, '--f': c.f, '--b': 0, '--glow': c.glow, '--ml': c.ml ?? c.l, '--mt': c.mt ?? c.t }}
            >
              <img src={`/apps/${c.app}.png`} alt="" width={c.s} height={c.s} />
            </span>
          ))}
          <span className="ic buddy" style={{ '--l': 88, '--t': -30, '--s': 86, '--d': 1.5, '--f': 6, '--b': 0, '--glow': 'rgba(47, 107, 255, 0.45)' }}>
            <img src="/mascot.png" alt="" width="86" height="86" />
          </span>
        </div>

        <div className={`stage s-${id} b${beat}`} role="img" aria-label="Four moments on a Mac. You hold fn and talk, and your words land in a Slack message. You press fn twice and abble records the Google Meet call from the notch. Mid-call, Claude Code asks which database to use, and one click in the notch answers it. After the call, you drag the recording out of the notch into Claude and ask for the follow-ups.">
          <Image src="/sky/stage.webp" alt="" fill unoptimized priority className="wall" />
          <div aria-hidden="true">
            <Slack beat={id === 'dictate' ? beat : 0} on={id === 'dictate'} />
            <Meet on={id === 'meeting' || id === 'agents'} />
            <Claude beat={id === 'context' ? beat : 0} on={id === 'context'} />

            <div className="hw-notch" />
            <Panel c={CROP.listen} className="h-small" show={id === 'dictate' && beat === 1} />
            <Panel c={CROP.rec} className="h-small" show={(id === 'meeting' && beat >= 4) || (id === 'agents' && (beat === 0 || beat >= 4))} />
            <Panel c={CROP.ask} className="h-ask" show={id === 'agents' && beat >= 1 && beat < 4}>
              <i className={`h-press${id === 'agents' && beat === 3 ? ' on' : ''}`} />
            </Panel>
            <Panel c={CROP.meet} className="h-meet" show={id === 'context' && beat >= 1 && beat < 3} />

            <span className={`ptr${id === 'agents' && beat >= 2 && beat < 4 ? ' on' : ''}${id === 'agents' && beat === 3 ? ' down' : ''}`} />
            <span className={`drag${id === 'context' && beat >= 2 && beat < 4 ? ' on' : ''}${id === 'context' && beat >= 3 ? ' fly' : ''}`}>
              <span className="drag-chip"><Svg d={P.file} size={16} /><span><b>orders demo · transcript</b><small>34 min call</small></span></span>
              <span className="ptr on" />
            </span>

            <div className={`fnkey${fnDown ? ' down' : ''}${id === 'dictate' || id === 'meeting' ? '' : ' away'}`}>
              <kbd>fn</kbd>
              <span>{fnText}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
