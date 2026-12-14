import Link from 'next/link';
import Faq from '@/components/ui/faq';
import Plans from '@/components/ui/plans';
import Rivals from '@/components/ui/rivals';
import { MONTHLY, PRICE, RIVALS, WALL } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: `Pricing: ${PRICE} a Month, Free for 7 Days`,
  description: `abble is free for 7 days, then ${MONTHLY}, for Mac dictation, meeting notes with no bot and Claude Code in the notch. Post about it on X and get 3 months free.`,
  path: '/pricing',
});

const FAQS = [
  {
    q: 'How much does abble cost?',
    a: `Free for 7 days with no card, then ${PRICE} a month, the same price everywhere. One plan with everything: 60 hours of dictation a month, unlimited meeting recordings and Claude Code in the notch. Cancel anytime.`,
  },
  {
    q: 'How do I get 3 months free?',
    a: 'Post about abble on X with the link, in your own words. When it gets 299 views, paste its link into abble. We check it by hand and add the 3 months, usually within a day. It needs to be public, mention abble and stay up for the 3 months. It works once per person.',
    link: ['/post', 'how to post'],
  },
  {
    q: 'Does abble need the cloud?',
    a: "For dictation online, yes: the audio goes to abble's cloud to be turned into text, and abble doesn't keep it. Offline, dictation runs on your Mac with Apple's speech engine, and meeting transcripts always do.",
  },
  {
    q: 'Do you have team plans?',
    a: `Each person gets abble for ${PRICE} a month. For a team, see abble for teams at ${SITE.url}/teams, or email ${SITE.email} and tell us how many people.`,
  },
];

export default function Pricing() {
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">7 days free. then <em>{PRICE}</em> a month.</h1>
          <p className="ss">one plan, one price for everyone. cancel anytime, and it works offline too.</p>
        </div>
      </section>

      <section className="pricing2" style={{ paddingTop: 0, paddingBottom: 32 }}>
        <div className="medium center">
          <Plans />
          <p className="works2"><Link href="/wall">{WALL} ›</Link></p>
        </div>
      </section>

      <section className="block">
        <div className="medium">
          <h2 className="sh sh-s">the Wispr Flow Apple <em>never made</em>.</h2>
          <p className="ss rivals-ss">dictation that lives in your notch, and keeps working offline.</p>
          <Rivals />
          <p className="note">
            {RIVALS.map((r) => `${r.name}: ${r.source}, checked ${r.checked}.`).join(' ')} Prices in US dollars before tax; local prices differ by country.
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
