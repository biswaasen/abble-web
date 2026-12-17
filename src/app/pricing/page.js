import Faq from '@/components/ui/faq';
import Plans from '@/components/ui/plans';
import Rivals from '@/components/ui/rivals';
import { BET, REWARD, RIVALS, launch, now, reach } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

const sale = launch();

export const metadata = pageMeta({
  title: `Pricing: Free for 7 Days, Then ${now()} Once or Bet ${BET} on Yourself`,
  description: `abble is free for 7 days. Then pay ${now()} once, or bet ${BET} on yourself: post about abble on X, and at ${reach()} views we refund all ${BET}. No subscription.`,
  path: '/pricing',
});

const FAQS = [
  {
    q: 'How much does abble cost?',
    a: `Free for 7 days with no card. Then pick one: ${now()} once to keep abble, with every 1.x update, or ${BET} as a bet on yourself: post about abble on X, and at ${reach()} views we refund all ${BET}. No subscription either way.${sale ? ` ${sale.price} is the launch price, until ${sale.until}.` : ''} One price in US dollars for everyone; checkout may show it in your currency.`,
  },
  {
    q: 'How does the bet work?',
    a: `Pay ${BET} for abble, then post about it on X with the link, in your own words. When the post reaches ${reach()} views, email its link to ${SITE.email} from the email you sign in to abble with. We check it by hand, usually within a day, and refund all ${BET}. Miss it and you still keep abble, plus ${REWARD}. The post needs to be public, mention abble and stay up. One per person and per X account.`,
    link: ['/post', 'how to post'],
  },
  {
    q: 'Does abble need the cloud?',
    a: "No. Dictation runs on your Mac with an on-device speech model, and Apple's speech engine as a backup, so it works offline. abble's server keeps your account, your devices and your purchase, never your text or audio.",
  },
];

export default function Pricing() {
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">free for 7 days. then <em>pick one</em>.</h1>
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
          <Faq items={FAQS} />
          <p className="note">for teams, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div>
      </section>
    </div>
  );
}
