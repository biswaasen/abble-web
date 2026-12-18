import Link from 'next/link';
import Hero from '@/components/home/hero';
import Features from '@/components/home/features';
import Love from '@/components/home/love';
import Faq from '@/components/ui/faq';
import Plans from '@/components/ui/plans';
import { pricing, reach } from '@/lib/pricing';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export async function generateMetadata() {
  const { price } = await pricing();
  return pageMeta({
    title: "abble pings you when your AI agent needs you",
    description:
      `abble drops Claude Code's questions from your Mac's notch, so you can step away until your agent needs you. Answer with a click, or hold fn and talk. Free for 7 days, then ${price} once.`,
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
    a: "Claude Code today, in Terminal, Cursor and VS Code: its questions, permission requests and plans drop from the notch as cards. In the Claude app, the notch tells you a session needs you and opens it. You can dictate prompts into any agent's chat box.",
  },
  {
    q: 'How much does abble cost?',
    a: `Free for 7 days with no card. Then ${price} once, and abble is yours forever, with all 1.x updates. No subscription. Post about abble on X, hit ${reach()} views, and you get your ${price} back.`,
    ...(deal && { india: `Free for 7 days with no card. Then ${deal.price} once, the India launch price until ${deal.short}, and abble is yours forever, with all 1.x updates. No subscription. Post about abble on X, hit ${reach()} views, and you get your ${deal.price} back.` }),
  },
  {
    q: 'Does abble work offline?',
    a: "Yes. Dictation runs on your Mac with an on-device speech model, and Apple's speech engine as a backup, so it works with no connection.",
  },
  {
    q: 'Which Macs does abble work on?',
    a: `abble needs ${SITE.requirements}. On a Mac without a notch, it sits at the top centre of the screen instead.`,
  },
  {
    q: 'How is abble different from Wispr Flow?',
    a: `Wispr Flow is dictation, done in the cloud. abble is built around your agents: their asks come to the notch, and you answer by click or by voice. Its dictation runs on your Mac and works offline, and it's ${price} once, with no subscription.`,
  },
  {
    q: 'When can I download abble?',
    a: "Now. Download it, sign in with Google and hold fn to talk. abble is free for 7 days.",
  },
];

export default async function Home() {
  const { price, deal } = await pricing();
  return (
    <div className="home">
      <Hero />

      <Features />

      <Love />

      <section className="pricing2" id="pricing">
        <div className="medium center">
          <h2 className="sh">free for 7 days. then <em>yours forever</em>.</h2>
          <Plans />
          <p className="works2"><Link href="/pricing">see pricing ›</Link></p>
        </div>
      </section>

      <section className="faq2" id="faq">
        <div className="medium">
          <h2 className="sh">questions.</h2>
          <Faq items={faqs(price, deal)} />
        </div>
      </section>
    </div>
  );
}
