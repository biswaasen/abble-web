import Link from 'next/link';
import Hero from '@/components/home/hero';
import Features from '@/components/home/features';
import Love from '@/components/home/love';
import Faq from '@/components/ui/faq';
import Plans from '@/components/ui/plans';
import { PRICING, money } from '@/lib/pricing';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: "abble: Answer AI Agents and Dictate from Your Mac's Notch",
  description:
    "Talk to Claude Code and type less everywhere else, all from your Mac's fn key: hold it to dictate in any app, press it twice to record a meeting with no bot, and answer your agent from the notch. Free to start.",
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
    q: 'Is abble free?',
    a: `Yes. The free plan gives you ${PRICING.free.wordsPerWeek.toLocaleString('en-US')} words a week, ${PRICING.free.meetingsPerMonth} meeting recordings a month, and Claude Code in the notch for ${PRICING.extrasMonths} months. Pro is ${money(PRICING.pro.monthly)} a month or ${money(PRICING.pro.yearly)} a year.`,
  },
  {
    q: 'Does abble work offline?',
    a: "Yes. Dictation and meeting transcripts use Apple's on-device speech engine, so they work without internet and your audio stays on your Mac.",
  },
  {
    q: 'Which Macs does abble work on?',
    a: `abble needs ${SITE.requirements}. On a Mac without a notch, it sits at the top centre of the screen instead.`,
  },
  {
    q: 'How is abble different from Wispr Flow?',
    a: `Wispr Flow is dictation, done in the cloud. abble is built around your agents: their asks come to the notch, and you answer by click or by voice. Its dictation runs on your Mac and works offline, and Pro costs ${money(PRICING.pro.monthly)} a month.`,
  },
  {
    q: 'When can I download abble?',
    a: `The private beta opens on ${SITE.betaDate}, and abble launches on ${SITE.launchDate}. Leave your email and we'll send you the download.`,
  },
];

export default function Home() {
  return (
    <div className="home">
      <Hero />

      <Features />

      <Love />

      <section className="pricing2" id="pricing">
        <div className="medium center">
          <h2 className="sh">free to <em>start</em>.</h2>
          <Plans />
          <p className="works2">beta opens {SITE.betaDate.toLowerCase()}. <Link href="/pricing">compare every plan ›</Link> <Link href="/teams">abble for teams ›</Link></p>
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
