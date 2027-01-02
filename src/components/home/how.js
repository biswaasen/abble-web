import { Dots, Speaker } from '@/components/ui/toys';

const STEPS = [
  ['claude finishes.', 'use him the way you always do.', <img key="claude" src="/apps/claude.png" alt="" width="64" height="64" />],
  ['a small card comes up.', 'the short version, right above the message box.', <span key="card" className="mini"><img src="/mascot96.png" alt="" width="28" height="28" /><b /><b /></span>],
  ['read it, or just listen.', 'it reads it to you, word by word. don\u2019t want sound? mute it.', <span key="sound" className="mini round"><Speaker /><Dots /></span>],
];

export default function How() {
  return (
    <section className="part">
      <div className="wrap">
        <h2 className="sh">you do <em>nothing new.</em></h2>
        <ol className="how">
          {STEPS.map(([line, rest, piece], i) => (
            <li key={line}>
              <div className="piece" aria-hidden="true"><em>{i + 1}</em>{piece}</div>
              <h3>{line}</h3>
              <p>{rest}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
