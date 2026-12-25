import Image from 'next/image';
import Link from 'next/link';
import Cut from '@/components/ui/cut';
import Typing from '@/components/home/typing';

const SAID = 'look at the failing login test and make it retry before it gives up';
const SIZES = '(max-width: 734px) 92vw, 460px';

function Screen({ at = '50% 100%', children }) {
  return (
    <div className="fr-screen" aria-hidden="true">
      <Image src="/sky/screen.webp" alt="" fill unoptimized className="fr-backdrop" style={{ objectPosition: at }} />
      {children}
    </div>
  );
}

const ROWS = [
  {
    id: 'claude-code',
    title: <>hold <kbd>fn</kbd><br />to answer your agents.</>,
    say: (
      <>
        <p className="fr-them">Claude: install dependencies?</p>
        <p className="fr-me">allow</p>
      </>
    ),
    screen: (
      <Screen at="100% 100%">
        <Cut src="/panels/permission.png" w={1240} h={602} x={161} y={14} cw={918} ch={485} r={68} width="74%" sizes={SIZES} alt="" />
      </Screen>
    ),
  },
  {
    id: 'dictation',
    title: <>hold <kbd>fn</kbd><br />to dictate.</>,
    more: <>let go, and your words are typed. fix a name, and abble learns it.</>,
    say: <p className="fr-me">make the login test retry</p>,
    screen: (
      <Screen>
        <Cut src="/notch/talk.png" w={1240} h={256} x={324} y={0} cw={592} ch={76} r={18} width="44%" sizes={SIZES} alt="" className="fr-notch" />
        <div className="fr-app">
          <div className="fr-app-bar"><span className="dots"><i /><i /><i /></span><img src="/apps/claude.png" alt="" width="16" height="16" />Claude</div>
          <h4>How can I help you this evening?</h4>
          <div className="fr-compose">
            <Typing text={SAID} />
            <div className="fr-compose-row"><i className="fr-plus">+</i><i className="fr-send">↑</i></div>
          </div>
        </div>
      </Screen>
    ),
  },
  {
    id: 'pile',
    title: <>many agents,<br />one at a time.</>,
    more: <>claude code, grok build (was cursor), codex, copilot, gemini and more. they wait their turn in the notch. <Link href="/support#agents">connect yours ›</Link></>,
    say: (
      <>
        <p className="fr-them">Grok Build: which database?</p>
        <p className="fr-me">postgres</p>
      </>
    ),
    screen: (
      <Screen at="0% 100%">
        <Cut src="/panels/agents.png" w={1240} h={930} x={161} y={14} cw={918} ch={813} r={68} width="66%" sizes={SIZES} alt="" />
      </Screen>
    ),
  },
];

export default function Features() {
  return (
    <section className="does" id="how">
      <div className="wrap">
        <h2 className="sh">it all starts with <em>fn</em>.</h2>
        <div className="fr">
          {ROWS.map((r, i) => (
            <article key={r.id} id={r.id} className={i % 2 ? 'fr-row flip' : 'fr-row'}>
              {r.screen}
              <div className="fr-text">
                <div className="fr-say" aria-hidden="true">{r.say}</div>
                <h3>{r.title}</h3>
                {r.more && <p className="fr-more">{r.more}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
