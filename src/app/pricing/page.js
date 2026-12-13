import Link from 'next/link';
import Faq from '@/components/ui/faq';
import Plans from '@/components/ui/plans';
import { PRICE, RIVALS, VIEWS } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: `Pricing: ${PRICE}, Paid Once`,
  description: `abble costs ${PRICE}, paid once, for unlimited Mac dictation, meeting notes with no bot and Claude Code in the notch. No subscription. Post about it on X and get your ${PRICE} back.`,
  path: '/pricing',
});

const FAQS = [
  {
    q: 'How much does abble cost?',
    a: `${PRICE}, paid once. There is no subscription, no free or pro plan, no cloud plan and nothing extra to buy. Everything abble does is included.`,
  },
  {
    q: 'How do I get my money back?',
    a: `Post about abble on X. When your post reaches ${VIEWS} views, send the link to ${SITE.email} and we refund your ${PRICE}.`,
  },
  {
    q: 'Does abble need the cloud?',
    a: "No. Dictation and meeting transcripts use Apple's speech engine on your Mac, so they work offline and your audio stays on your Mac. If you want, you can add your own Groq key for cloud speech; nothing is sent anywhere unless you do.",
  },
  {
    q: 'Do you have team plans?',
    a: `Each person gets abble for ${PRICE}, paid once. For a team, see abble for teams at ${SITE.url}/teams, or email ${SITE.email} and tell us how many people.`,
  },
];

export default function Pricing() {
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">talk all you like. pay <em>{PRICE}</em> once.</h1>
          <p className="ss">no subscription, no cloud plan, nothing extra. the speech to text runs on your own mac, so it works offline.</p>
        </div>
      </section>

      <section className="pricing2" style={{ paddingTop: 0, paddingBottom: 32 }}>
        <div className="medium center">
          <Plans />
        </div>
      </section>

      <section className="block">
        <div className="narrow">
          <h2 className="sh sh-s">what others <em>charge</em>.</h2>
          <div className="table-scroll lc">
            <table className="vs">
              <thead>
                <tr><th scope="col">App</th><th scope="col">Price</th><th scope="col">Speech to text</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td className="us">abble</td>
                  <td className="us">{PRICE}, paid once</td>
                  <td className="us">On your Mac</td>
                </tr>
                {RIVALS.map((r) => (
                  <tr key={r.name}>
                    <td><Link href={r.href}>{r.name}</Link></td>
                    <td>{r.price}</td>
                    <td>{r.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
