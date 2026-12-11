import Link from 'next/link';
import Faq from '@/components/ui/faq';
import { PRICING, money } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'abble for Teams: Talk to Claude Code, Record Calls With No Bot',
  description: `Give your team abble: hold fn to talk to Claude Code, answer its questions from the notch, and record calls with no bot. Speech to text stays on each Mac. Pro is ${money(PRICING.pro.monthly)} a person a month. Book a call to set up your team.`,
  path: '/teams',
});

const CALL = `mailto:${SITE.email}?subject=${encodeURIComponent('Book a call: abble for teams')}&body=${encodeURIComponent('Team size:\nAgents you use:\nGood times for a call:\n')}`;

const WHY = [
  ['fn', 'everyone talks to their agents', 'hold fn to prompt Claude Code by voice. its questions, permission requests and plans drop from the notch in Terminal, Cursor and VS Code, so nobody leaves an agent waiting.'],
  ['2×', 'calls with no bot', 'press fn twice to record a call from the mac itself. nobody in the call sees a bot, and the transcript is ready to hand to Claude.'],
  ['mac', 'voice stays on the laptop', 'speech to text runs on each mac with apple’s on-device engine, and it works offline. cloud mode stays off unless someone turns it on.'],
];

const START = [
  ['1', 'book a call', 'tell us how many people and which agents they use. we’ll work out seats and billing with you.'],
  ['2', 'join the beta', `the private beta opens on ${SITE.betaDate.toLowerCase()}. your whole team gets in together.`],
  ['3', 'install and talk', `abble needs ${SITE.requirements.replace('Apple silicon', 'apple silicon')}. it settles into the notch in a minute.`],
];

const FAQS = [
  {
    q: 'Does any audio leave the Mac?',
    a: "Not by default. Dictation and meeting transcripts use Apple's on-device speech engine, so the audio stays on the Mac and it works offline. Pro has an optional cloud accuracy mode, and it stays off unless someone turns it on.",
  },
  {
    q: 'Does a bot join our calls?',
    a: 'No. abble records the call on the Mac itself, so nothing joins the meeting and nobody else sees a recorder.',
  },
  {
    q: 'Which agents does abble work with?',
    a: "Claude Code today, in Terminal, Cursor and VS Code: its questions, permission requests and plans drop from the notch as cards. In the Claude app, the notch tells you a session needs you and opens it. Anyone can dictate prompts into any agent's chat box.",
  },
  {
    q: 'Is there a team plan?',
    a: `Not a separate plan yet. Each person uses Pro, at ${money(PRICING.pro.monthly)} a month or ${money(PRICING.pro.yearly)} a year. Book a call or email ${SITE.email}, and we'll set up your seats and billing with you.`,
  },
];

export default function Teams() {
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Teams', path: '/teams' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">abble for your <em>team</em>.</h1>
          <p className="ss">your team talks to Claude Code from the fn key. voice stays on each mac, and no bot joins your calls.</p>
          <div className="cta2">
            <a className="gbtn" href={CALL}>book a call</a>
            <Link className="gbtn white" href="/pricing">see pricing</Link>
          </div>
          <p className="note">pro is {money(PRICING.pro.monthly)} a person a month. beta opens {SITE.betaDate.toLowerCase()}.</p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2 className="sh sh-s">why teams pick <em>abble</em>.</h2>
          <ol className="steps">
            {WHY.map(([k, t, d]) => (
              <li key={t}>
                <b>{k}</b>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2 className="sh sh-s">how a team <em>starts</em>.</h2>
          <ol className="steps">
            {START.map(([k, t, d]) => (
              <li key={t}>
                <b>{k}</b>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="faq2">
        <div className="medium">
          <h2 className="sh sh-s">team <em>questions</em>.</h2>
          <Faq items={FAQS} />
        </div>
      </section>
    </div>
  );
}
