import Link from 'next/link';
import { pricing, reach } from '@/lib/pricing';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Refund and Cancellation Policy',
  description: 'Bought abble and it isn’t for you? Get a full refund within 7 days, no questions asked. No subscription, so nothing to cancel.',
  path: '/refund',
});

export default async function Refund() {
  const { price } = await pricing();
  return (
    <div className="page">
      <section className="page-hero">
        <div className="narrow">
          <h1 className="sh">refunds, <em>simply</em>.</h1>
          <p className="ss">last updated 19 december 2026.</p>
        </div>
      </section>
      <section className="simple">
        <div className="narrow">
          <div className="prose">
            <h2>7 day money back guarantee</h2>
            <ul>
              <li>
                If abble isn&rsquo;t right for you, email <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Refund')}`}>{SITE.email}</a>{' '}
                within 7 days of buying it, from the email you paid with, or use the link in your receipt. You get a full refund, no questions
                asked. If the law where you live gives you longer, you get longer.
              </li>
              <li>
                Refunds go back to the card or account you paid with, through Dodo Payments, our merchant of record. Your bank may take 5 to 10
                business days to show it.
              </li>
              <li>Once a purchase is refunded, abble locks the next time it opens.</li>
            </ul>
            <h2>The refund on X</h2>
            <p>
              This one is for the {price} price, not the launch price. Post about abble on X, and when the post reaches {reach()} views we
              refund your {price}, and abble stays yours.
              The rules are on the <Link href="/post">post page</Link>.
            </p>
            <h2>Cancelling</h2>
            <p>
              abble is a one-time purchase, not a subscription, so there&rsquo;s nothing to cancel and you&rsquo;re never charged again.
            </p>
            <h2>Contact</h2>
            <p>
              Please email us before you ask your bank for a chargeback. We&rsquo;ll sort it out faster:{' '}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
