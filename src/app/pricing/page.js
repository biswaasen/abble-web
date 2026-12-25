import Image from 'next/image';
import Cut from '@/components/ui/cut';
import Faq from '@/components/ui/faq';
import Plans from '@/components/ui/plans';
import Rivals from '@/components/ui/rivals';
import { RIVALS, TRIAL, once, paid, pricing, reach } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export async function generateMetadata() {
  const { price, deal } = await pricing();
  return pageMeta({
    title: `Pricing: ${paid(price, deal)} Once, Yours Forever`,
    description: `abble is ${once(price, deal)} and yours forever, with all 1.x updates. No account needed, free to use for 7 days, and a 7 day money back guarantee.`,
    path: '/pricing',
  });
}

const faqs = (price, deal) => [
  {
    q: 'How much does abble cost?',
    a: `${once(price, deal)}, and abble is yours forever, with all 1.x updates. It's not a subscription. There's a 7 day money back guarantee. Prices are in US dollars; checkout may show yours in your currency.`,
  },
  {
    q: 'Can I use abble before I buy it?',
    a: `Yes. ${TRIAL} After the 7 days abble asks you to buy it. You pay once on abble.si and get a license key, on the page and by email. Paste it into abble and it stays unlocked. One key works on 5 Macs.`,
  },
  {
    q: 'Can I get a refund?',
    a: `Yes, within 7 days, no questions asked. Email ${SITE.email} or use the link in your receipt.`,
    link: ['/refund', 'refund policy'],
  },
  {
    q: `How do I get my ${paid(price, deal)} back on X?`,
    a: `Post about abble on X. When the post hits ${reach()} views, email its link to ${SITE.email} from the email you paid with, and we refund what you paid, usually within a day. One per person.`,
    link: ['/refund#x', 'refund policy'],
  },
  {
    q: 'Does abble need the cloud?',
    a: "No. Dictation runs on your Mac with an on-device speech model, and Apple's speech engine as a backup, so it works offline. abble has no accounts. Its server keeps your purchase, never your text or audio.",
  },
];

export default async function Pricing() {
  const { price, deal } = await pricing();
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }])} />
      <section className="cost">
        <div className="wrap">
          <h1 className="sh">pay once. <em>yours forever</em>.</h1>
          <p className="ss">no account needed. use it free for 7 days, or buy it right now.</p>
          <div className="cost-card">
            <div className="cost-art" aria-hidden="true">
              <Image src="/sky/screen.webp" alt="" fill unoptimized preload className="fr-backdrop" />
              <Cut src="/panels/agents.png" w={1240} h={930} x={161} y={0} cw={918} ch={827} r={68} width="80%" sizes="(max-width: 734px) 80vw, 480px" alt="" />
            </div>
            <Plans />
          </div>
        </div>
      </section>

      <section className="block">
        <div className="medium">
          <h2 className="sh sh-s">wispr types for you. abble also <em>tells you</em> when claude needs you.</h2>
          <p className="ss">{paid(price, deal)} once. less than one month of wispr flow.</p>
          <Rivals />
          <p className="note">
            {RIVALS.map((r) => `${r.name}: ${r.source}, checked ${r.checked}.`).join(' ')} Prices in US dollars before tax.
          </p>
        </div>
      </section>

      <section className="questions">
        <div className="medium">
          <h2 className="sh sh-s">pricing <em>questions</em>.</h2>
          <Faq items={faqs(price, deal)} />
          <p className="note">for teams, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div>
      </section>
    </div>
  );
}
