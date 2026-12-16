import Faq from '@/components/ui/faq';
import Plans from '@/components/ui/plans';
import Rivals from '@/components/ui/rivals';
import { PRICE, RIVALS, VIEWS, launch } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

const sale = launch();

export const metadata = pageMeta({
  title: `Pricing: ${sale ? `${sale.price} Launch Price` : `${PRICE} Once`}, or Free for a Post on X`,
  description: `abble is free for 7 days, then ${sale ? `${sale.price} once, down from ${PRICE}` : `${PRICE} once`}, with no subscription. Or post about it on X: at ${VIEWS} views it's yours for life, and buyers get 100% back.`,
  path: '/pricing',
});

const FAQS = [
  {
    q: 'How much does abble cost?',
    a: `Free for 7 days with no card, then ${PRICE} once. It's a one-time purchase, yours to keep, with every 1.x update, and there's no subscription. One price in US dollars for everyone; checkout may show it in your currency.${sale ? ` Until ${sale.until}, the launch price is ${sale.price}.` : ''}`,
  },
  {
    q: 'How do I get abble for $0?',
    a: `Post about abble on X with the link, in your own words. When the post reaches ${VIEWS} views, email its link to ${SITE.email} from the email you sign in to abble with. We check it by hand, usually within a day. If you haven't bought abble, it's yours for life. If you have, you get 100% back, any time. The post needs to be public, mention abble and stay up. One per person and per X account.`,
    link: ['/post', 'how to post'],
  },
  {
    q: 'Does abble need the cloud?',
    a: "No. Dictation runs on your Mac with an on-device speech model, and Apple's speech engine as a backup, so it works offline. Meetings never leave your Mac. abble's server keeps your account, your devices and your purchase, never your text or audio.",
  },
  {
    q: 'Do you have team plans?',
    a: `Each person gets their own abble for ${PRICE}, once. For a team, see abble for teams at ${SITE.url}/teams, or email ${SITE.email} and tell us how many people.`,
  },
];

export default function Pricing() {
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">pay once. or <em>post once</em>.</h1>
          <p className="ss">7 days free, no card. then pick one.</p>
        </div>
      </section>

      <section className="pricing2" style={{ paddingTop: 0, paddingBottom: 32 }}>
        <div className="medium center">
          <Plans />
        </div>
      </section>

      <section className="block">
        <div className="medium">
          <h2 className="sh sh-s">the Wispr Flow Apple <em>never made</em>.</h2>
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
          <Faq items={FAQS} />
        </div>
      </section>
    </div>
  );
}
