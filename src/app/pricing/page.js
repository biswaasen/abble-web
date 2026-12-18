import Faq from '@/components/ui/faq';
import Plans from '@/components/ui/plans';
import Rivals from '@/components/ui/rivals';
import { RIVALS, pricing, reach } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export async function generateMetadata() {
  const { price } = await pricing();
  return pageMeta({
    title: `Pricing: Free for 7 Days, Then ${price} Once`,
    description: `abble is free for 7 days, then ${price} once and yours forever, with all 1.x updates. Post about abble on X, hit ${reach()} views, and get your ${price} back. No subscription.`,
    path: '/pricing',
  });
}

const faqs = (price, deal) => [
  {
    q: 'How much does abble cost?',
    a: `Free for 7 days with no card. Then ${price} once, and abble is yours forever, with all 1.x updates. No subscription. Post about abble on X, hit ${reach()} views, and you get your ${price} back. Prices are in US dollars; checkout may show yours in your currency.`,
    ...(deal && { india: `Free for 7 days with no card. Then ${deal.price} once, the India launch price until ${deal.short}, and abble is yours forever, with all 1.x updates. No subscription. Post about abble on X, hit ${reach()} views, and you get your ${deal.price} back.` }),
  },
  {
    q: 'How do I get my money back on X?',
    a: `Buy abble, then post about it on X with a short screen recording of the notch. When the post hits ${reach()} views, email its link to ${SITE.email} from the email you sign in to abble with. We check it by hand, usually within a day, and refund what you paid. The post needs to be public, mention abble and stay up. One per person.`,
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
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">free for 7 days. then <em>yours forever</em>.</h1>
          <p className="ss">
            {deal && <span className="india">{deal.price} once, launch price till {deal.short}.</span>}
            <span className={deal ? 'world' : undefined}>{price} once, less than one month of wispr flow.</span>
          </p>
        </div>
      </section>

      <section className="pricing2" style={{ paddingTop: 0, paddingBottom: 32 }}>
        <div className="medium center">
          <Plans />
        </div>
      </section>

      <section className="block">
        <div className="medium">
          <h2 className="sh sh-s">wispr types for you. abble also <em>tells you</em> when claude needs you.</h2>
          <p className="ss rivals-ss">dictation that lives in your notch, and keeps working offline.</p>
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
