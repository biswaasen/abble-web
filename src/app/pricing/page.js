import Image from 'next/image';
import Cut from '@/components/ui/cut';
import Faq from '@/components/ui/faq';
import Plans from '@/components/ui/plans';
import Rivals from '@/components/ui/rivals';
import { RIVALS, once, pricing, reach } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export async function generateMetadata() {
  const { price } = await pricing();
  return pageMeta({
    title: `Pricing: ${price} Once, Yours Forever`,
    description: `abble is ${price} once and yours forever, with all 1.x updates. Not a subscription, and there's a 7 day money back guarantee.`,
    path: '/pricing',
  });
}

const faqs = (price, deal) => [
  {
    q: 'How much does abble cost?',
    a: `${once(price, deal)}, and abble is yours forever, with all 1.x updates. It's not a subscription. There's a 7 day money back guarantee. Prices are in US dollars; checkout may show yours in your currency.`,
  },
  {
    q: 'Can I get a refund?',
    a: `Yes, within 7 days, no questions asked. Email ${SITE.email} or use the link in your receipt.`,
    link: ['/refund', 'refund policy'],
  },
  {
    q: `How do I get my ${price} back on X?`,
    a: `It's for the ${price} price, not the launch price. Buy abble, then post about it on X with a short screen recording of the notch. When the post hits ${reach()} views, email its link to ${SITE.email} from the email you sign in to abble with. We check it by hand, usually within a day, and refund your ${price}. The post needs to be public, mention abble and stay up. One per person.`,
    link: ['/post', 'how to post'],
  },
  {
    q: 'Does abble need the cloud?',
    a: "No. Dictation runs on your Mac with an on-device speech model, and Apple's speech engine as a backup, so it works offline. abble's server keeps your account, your devices and your purchase, never your text or audio.",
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
          <p className="ss">not a subscription. 7 day money back guarantee.</p>
          <div className="cost-card">
            <div className="cost-art" aria-hidden="true">
              <Image src="/sky/screen.webp" alt="" fill unoptimized preload className="fr-backdrop" />
              <Cut src="/panels/question.png" w={1240} h={840} x={161} y={0} cw={918} ch={737} r={68} width="80%" sizes="(max-width: 734px) 80vw, 480px" alt="" />
            </div>
            <Plans />
          </div>
        </div>
      </section>

      <section className="block">
        <div className="medium">
          <h2 className="sh sh-s">wispr types for you. abble also <em>tells you</em> when claude needs you.</h2>
          <p className="ss">{deal ? deal.price : price} once. less than one month of wispr flow.</p>
          <Rivals />
          <p className="note">
            {RIVALS.map((r) => `${r.name}: ${r.source}, checked ${r.checked}.`).join(' ')} Prices in US dollars before tax.
          </p>
        </div>
      </section>

      <section className="faq2">
        <div className="medium">
          <h2 className="sh sh-s">pricing <em>questions</em>.</h2>
          <Faq items={faqs(price, deal)} />
          <p className="note">for teams, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div>
      </section>
    </div>
  );
}
