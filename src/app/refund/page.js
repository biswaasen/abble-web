import Link from 'next/link';
import { BET, reach } from '@/lib/pricing';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Refund and Cancellation Policy',
  description: 'Try abble free for 7 days. Bought it and it isn’t for you? Get a full refund within 14 days. No subscription, so nothing to cancel.',
  path: '/refund',
});

export default function Refund() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="narrow">
          <h1 className="sh">refunds, <em>simply</em>.</h1>
          <p className="ss">last updated 17 december 2026.</p>
        </div>
      </section>
      <section className="simple">
        <div className="narrow">
          <div className="prose">
            <h2>Try it before you pay</h2>
            <p>abble is free for 7 days, so you can see if it works for you first. You aren&rsquo;t charged for the trial.</p>
            <h2>14 days to change your mind</h2>
            <ul>
              <li>
                If abble isn&rsquo;t right for you, email <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Refund')}`}>{SITE.email}</a>{' '}
                within 14 days of buying it, from the email you sign in to abble with. You get a full refund, no questions asked.
              </li>
              <li>
                Refunds go back to the card or account you paid with, through Dodo Payments, our merchant of record. Your bank may take 5 to 10
                business days to show it.
              </li>
              <li>Once a purchase is refunded, it&rsquo;s removed from your account.</li>
            </ul>
            <h2>The {BET} bet</h2>
            <p>
              Took the {BET} bet? Post about abble on X, and when the post reaches {reach()} views we refund all {BET}, at any time, and abble
              stays yours. The rules are on the <Link href="/post">offer page</Link>.
            </p>
            <h2>Cancelling</h2>
            <p>
              abble is a one-time purchase, not a subscription, so there&rsquo;s nothing to cancel and you&rsquo;re never charged again. If
              you don&rsquo;t want abble after the trial, just don&rsquo;t buy it.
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
