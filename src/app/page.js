import Link from 'next/link';
import Hero from '@/components/home/hero';
import Features from '@/components/home/features';
import Love from '@/components/home/love';
import Free from '@/components/home/free';
import Faq from '@/components/ui/faq';
import Plans from '@/components/ui/plans';
import { MONTHLY, PRICE } from '@/lib/pricing';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: "abble pings you when your agents need an answer, and you're watching YouTube",
  description:
    `abble drops Claude Code's questions from your Mac's notch, so you can step away until your agent needs you. Hold fn to dictate in any app, press it twice to record a meeting with no bot. Free for 7 days, then ${MONTHLY}, or 3 months free for a post on X.`,
  path: '/',
});

const FAQS = [
  {
    q: 'What is abble?',
    a: "abble lets you talk to Claude Code and type less everywhere else, all from the fn key. Hold fn to dictate into any app. Press it twice to record a meeting with no bot in the call; the transcript stays on your Mac, ready to hand to an agent. And when Claude Code asks a question, wants to run a command or has a plan ready, a card drops from your Mac's notch: click the answer, or hold fn and say it.",
  },
  {
    q: 'Which agents does abble work with?',
    a: "Claude Code today, in Terminal, Cursor and VS Code: its questions, permission requests and plans drop from the notch as cards. In the Claude app, the notch tells you a session needs you and opens it. You can dictate prompts into any agent's chat box.",
  },
  {
    q: 'How much does abble cost?',
    a: `Free for 7 days, then ${PRICE} a month, the same everywhere. That covers 60 hours of dictation a month, unlimited meeting recordings and Claude Code in the notch. Post about abble on X and get 3 months free.`,
  },
  {
    q: 'Does abble work offline?',
    a: "Yes. Online, dictation goes to abble's cloud, which doesn't keep the audio. Offline, it runs on your Mac with Apple's speech engine, so it keeps working. Meeting transcripts are always made on your Mac, and their audio stays there.",
  },
  {
    q: 'Which Macs does abble work on?',
    a: `abble needs ${SITE.requirements}. On a Mac without a notch, it sits at the top centre of the screen instead.`,
  },
  {
    q: 'How is abble different from Wispr Flow?',
    a: `Wispr Flow is dictation, done in the cloud. abble is built around your agents: their asks come to the notch, and you answer by click or by voice. Its dictation keeps working offline, meetings stay on your Mac, and it costs ${PRICE} a month.`,
  },
  {
    q: 'When can I download abble?',
    a: "Now. Download it, sign in with Google and hold fn to talk. abble is free for 7 days.",
  },
];

export default function Home() {
  return (
    <div className="home">
      <Hero />

      <Features />

      <Free />

      <Love />

      <section className="pricing2" id="pricing">
        <div className="medium center">
          <h2 className="sh">one plan. <em>or free</em>.</h2>
          <Plans />
          <p className="works2">free for 7 days. <Link href="/pricing">see pricing ›</Link> <Link href="/teams">abble for teams ›</Link></p>
        </div>
      </section>

      <section className="faq2" id="faq">
        <div className="medium">
          <h2 className="sh">questions.</h2>
          <Faq items={FAQS} />
        </div>
      </section>
    </div>
  );
}
