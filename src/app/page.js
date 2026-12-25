import Link from 'next/link';
import Hero from '@/components/home/hero';
import Features from '@/components/home/features';
import Love from '@/components/home/love';
import Faq from '@/components/ui/faq';
import Help from '@/components/ui/help';
import Plans from '@/components/ui/plans';
import Priceline from '@/components/ui/priceline';
import { TRIAL, once, paid, pricing } from '@/lib/pricing';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export async function generateMetadata() {
  const { price, deal } = await pricing();
  return pageMeta({
    title: "abble pings you when your AI agent needs you",
    description:
      `abble drops Claude Code's questions from your Mac's notch, so you can step away until your agent needs you. Answer with a click, or hold fn and talk. ${once(price, deal)}, yours forever. No account needed.`,
    path: '/',
  });
}

const faqs = (price, deal) => [
  {
    q: 'What is abble?',
    a: "abble pings you when your AI agent needs you. When Claude Code asks a question, wants to run a command or has a plan ready, a card drops from your Mac's notch: click the answer, or hold fn and say it. Hold fn in any other app to dictate, so you talk back instead of typing.",
  },
  {
    q: 'Which agents does abble work with?',
    a: "Claude Code, in Terminal, Grok Build (was Cursor) and VS Code: its questions, permission requests and plans drop from the notch as cards. The Claude app, Grok Build's agent, Codex and other agents that support MCP can ask you in the notch too, once you connect them.",
    link: ['/support#agents', 'how to connect them'],
  },
  {
    q: 'What if several agents need me at once?',
    a: "Their cards wait in one pile, so you see one at a time. Answer it and the next one comes up, or swipe to look through them.",
  },
  {
    q: 'How much does abble cost?',
    a: `${once(price, deal)}, and abble is yours forever, with all 1.x updates. It's not a subscription. There's a 7 day money back guarantee. ${TRIAL}`,
  },
  {
    q: 'Can I get a refund?',
    a: `Yes, within 7 days, no questions asked. Email ${SITE.email} or use the link in your receipt.`,
    link: ['/refund', 'refund policy'],
  },
  {
    q: 'Does abble work offline?',
    a: "Yes. Dictation runs on your Mac with an on-device speech model, and Apple's speech engine as a backup, so it works with no connection.",
  },
  {
    q: 'How long can I dictate for?',
    a: "Up to 10 minutes in one go. Hold fn, talk, and let go: your words are typed where your cursor is.",
  },
  {
    q: 'Which Macs does abble work on?',
    a: `abble needs ${SITE.requirements}. On a Mac without a notch, it sits at the top centre of the screen instead.`,
  },
  {
    q: 'How is abble different from Wispr Flow?',
    a: `Wispr Flow is dictation, done in the cloud. abble is built around your agents: their asks come to the notch, and you answer by click or by voice. Its dictation runs on your Mac and works offline, and it's ${paid(price, deal)} once, with no subscription.`,
  },
  {
    q: 'When can I download abble?',
    a: `Now. ${TRIAL} You pay once on abble.si and paste the key you get by email into abble. Hold fn to talk.`,
  },
];

export default async function Home() {
  const { price, deal } = await pricing();
  return (
    <div className="home">
      <Hero><Priceline /></Hero>

      <Features />

      <Love />

      <section className="pricing" id="pricing">
        <div className="medium center">
          <h2 className="sh">pay once. <em>yours forever</em>.</h2>
          <Plans />
          <p className="works"><Link href="/pricing">see pricing ›</Link></p>
        </div>
      </section>

      <section className="questions" id="faq">
        <div className="medium">
          <h2 className="sh">questions.</h2>
          <Faq items={faqs(price, deal)} />
          <Help />
        </div>
      </section>
    </div>
  );
}
