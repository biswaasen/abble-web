import Image from 'next/image';
import Cut from '@/components/ui/cut';
import Typing from '@/components/home/typing';

const SAID = 'look at the failing login test and make it retry before it gives up';
const SIZES = '(max-width: 734px) 92vw, 460px';

function Screen({ wall = '50% 100%', children }) {
  return (
    <div className="fr-screen" aria-hidden="true">
      <Image src="/sky/screen.webp" alt="" fill unoptimized className="fr-wall" style={{ objectPosition: wall }} />
      {children}
    </div>
  );
}

const ROWS = [
  {
    id: 'dictation',
    title: <>hold <kbd>fn</kbd><br />to dictate.</>,
    say: <p className="fr-me">make the login test retry</p>,
    screen: (
      <Screen>
        <Cut src="/notch/listening.png" w={760} h={150} x={84} y={0} cw={592} ch={76} r={18} width="44%" sizes={SIZES} alt="" className="fr-notch" />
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
    id: 'meetings',
    title: <>press <kbd>fn</kbd> twice<br />to record a meeting.</>,
    say: <p className="fr-rec"><i />recording · 34:12</p>,
    screen: (
      <Screen wall="0% 100%">
        <Cut src="/panels/meeting.png" w={1240} h={788} x={161} y={14} cw={918} ch={671} r={68} width="70%" sizes={SIZES} alt="" />
      </Screen>
    ),
  },
  {
    id: 'claude-code',
    title: <>hold <kbd>fn</kbd><br />to answer your agents.</>,
    say: (
      <>
        <p className="fr-them">Claude: run this command?</p>
        <p className="fr-me">allow</p>
      </>
    ),
    screen: (
      <Screen wall="100% 100%">
        <Cut src="/panels/permission.png" w={1240} h={644} x={161} y={14} cw={918} ch={527} r={68} width="74%" sizes={SIZES} alt="" />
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
