import Link from 'next/link';
import Faq from '@/components/ui/faq';
import Steps from '@/components/ui/steps';
import { paid, pricing } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export async function generateMetadata() {
  const { price, deal } = await pricing();
  return pageMeta({
    title: 'abble for Teams: Answer Claude Code From the Notch',
    description: `Give your team abble: hold fn to talk to Claude Code, and answer its questions from the notch. Dictation stays on each Mac. abble is ${paid(price, deal)} a person, once. Book a call to set up your team.`,
    path: '/teams',
  });
}

const CALL = `mailto:${SITE.email}?subject=${encodeURIComponent('Book a call: abble for teams')}&body=${encodeURIComponent('Team size:\nAgents you use:\nGood times for a call:\n')}`;

const why = (price) => [
  ['fn', 'everyone talks to their agents', 'hold fn to prompt Claude Code by voice. its questions, permission requests and plans drop from the notch in Terminal, Grok Build and VS Code, so nobody leaves an agent waiting.'],
  ['mac', 'audio stays on the laptop', 'dictation runs on each mac with an on-device model, so it works offline and no audio leaves it.'],
  ['1×', 'one copy each', `${price} once a person. no seats, no subscription.`],
];

const START = [
  ['1', 'book a call', 'tell us how many people and which agents they use. we’ll work out how your team buys it.'],
  ['2', 'download abble', 'everyone downloads it, signs in with google and pays once.'],
  ['3', 'install and talk', `abble needs ${SITE.requirements.replace('Apple silicon', 'apple silicon')}. it settles into the notch in a minute.`],
];

const faqs = (price) => [
  {
    q: 'Does any audio leave the Mac?',
    a: "No. Dictation runs on the Mac with an on-device speech model, and Apple's speech engine as a backup. abble's server keeps each person's account, devices and purchase, never text or audio.",
  },
  {
    q: 'Which agents does abble work with?',
    a: "Claude Code, in Terminal, Grok Build (was Cursor) and VS Code: its questions, permission requests and plans drop from the notch as cards. The Claude app, Grok Build's agent, Codex and other agents that support MCP can ask you in the notch too, once you connect them.",
    link: ['/support#agents', 'how to connect them'],
  },
  {
    q: 'Is there a team plan?',
    a: `No separate plan. Each person gets their own abble for ${price}, once. Book a call or email ${SITE.email}, and we'll work out how your team buys it.`,
  },
];

export default async function Teams() {
  const { price, deal } = await pricing();
  const now = paid(price, deal);
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Teams', path: '/teams' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">abble for your <em>team</em>.</h1>
          <p className="ss">your team answers Claude Code from the notch, by click or by voice. dictation stays on each mac.</p>
          <div className="cta">
            <a className="gbtn" href={CALL}>book a call</a>
            <Link className="gbtn white" href="/pricing">see pricing</Link>
          </div>
          <p className="note">abble is {now} a person, once{deal && `, launch price till ${deal.short}`}. 7 day money back guarantee.</p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2 className="sh sh-s">why teams pick <em>abble</em>.</h2>
          <Steps items={why(now)} />
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2 className="sh sh-s">how a team <em>starts</em>.</h2>
          <Steps items={START} />
        </div>
      </section>

      <section className="questions">
        <div className="medium">
          <h2 className="sh sh-s">team <em>questions</em>.</h2>
          <Faq items={faqs(now)} />
        </div>
      </section>
    </div>
  );
}
