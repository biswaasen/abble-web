import Link from 'next/link';
import Faq from '@/components/ui/faq';
import Plans from '@/components/ui/plans';
import { COMPARE, PRICING, RIVALS, money } from '@/lib/pricing';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: `Pricing: Free, or Pro for ${money(PRICING.pro.monthly)} a Month`,
  description: `abble is free for ${PRICING.free.wordsPerWeek.toLocaleString('en-US')} words a week. Pro is ${money(PRICING.pro.monthly)} a month or ${money(PRICING.pro.yearly)} a year for unlimited Mac dictation and meeting notes.`,
  path: '/pricing',
});

const FAQS = [
  {
    q: 'How much does abble cost?',
    a: `abble is free for ${PRICING.free.wordsPerWeek.toLocaleString('en-US')} words a week and ${PRICING.free.meetingsPerMonth} meeting recordings a month. Pro is ${money(PRICING.pro.monthly)} a month, or ${money(PRICING.pro.yearly)} a year (${money(PRICING.pro.yearly / 12)} a month).`,
  },
  {
    q: 'How many words is 3,000 a week?',
    a: 'About 20 minutes of talking, or a few dozen Slack messages and a couple of long emails. It resets every week. Pro removes the limit.',
  },
  {
    q: 'What is cloud accuracy mode?',
    a: `An optional Pro mode that sends audio to a larger speech model in the cloud for better accuracy on names, accents and noisy rooms, up to ${PRICING.cloudHours} hours a month. It is off by default; normal dictation stays on your Mac.`,
  },
  {
    q: 'Can I use abble on more than one Mac?',
    a: `Pro works on up to ${PRICING.macs} Macs signed in to the same account.`,
  },
  {
    q: 'Can I cancel?',
    a: "Yes, any time. You keep Pro until the end of the period you paid for, then you're back on the free plan. Nothing is deleted.",
  },
  {
    q: 'Do you have team plans?',
    a: `Not a separate plan yet: each person uses Pro, and we set up your seats and billing with you. See abble for teams at ${SITE.url}/teams, or email ${SITE.email} and tell us how many people.`,
  },
];

function Cell({ v }) {
  if (v === true) return <span className="yes" aria-label="Yes" />;
  if (v === false) return <span className="no" aria-label="No" />;
  return v;
}

export default function Pricing() {
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">talk all you like. pay <em>{money(PRICING.pro.monthly)}</em>.</h1>
          <p className="ss">free to start. the speech to text runs on your own mac, so it works offline.</p>
        </div>
      </section>

      <section className="pricing2" style={{ paddingTop: 0, paddingBottom: 32 }}>
        <div className="medium center">
          <Plans />
        </div>
      </section>

      <section className="block">
        <div className="narrow">
          <h2 className="sh sh-s">free and pro, side by <em>side</em>.</h2>
          <div className="table-scroll lc">
            <table className="vs">
              <thead>
                <tr><th scope="col"><span className="sr">Feature</span></th><th scope="col">Free</th><th scope="col" className="us">Pro</th></tr>
              </thead>
              <tbody>
                {COMPARE.map(([f, free, pro]) => (
                  <tr key={f}><td>{f}</td><td><Cell v={free} /></td><td className="us"><Cell v={pro} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="narrow">
          <h2 className="sh sh-s">what others charge for <em>pro</em>.</h2>
          <div className="table-scroll lc">
            <table className="vs">
              <thead>
                <tr><th scope="col">App</th><th scope="col">Monthly</th><th scope="col">Yearly</th><th scope="col">Speech to text</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td className="us">abble</td>
                  <td className="us">{money(PRICING.pro.monthly)}</td>
                  <td className="us">{money(PRICING.pro.yearly)} a year</td>
                  <td className="us">On your Mac</td>
                </tr>
                {RIVALS.map((r) => (
                  <tr key={r.name}>
                    <td><Link href={r.href}>{r.name}</Link></td>
                    <td>{r.monthly}</td>
                    <td>{r.yearly}</td>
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
