import Link from 'next/link';
import Head from '@/components/ui/head';
import { reach } from '@/lib/pricing';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Refund and Cancellation Policy',
  description: 'Bought abble and it isn’t for you? Get a full refund within 7 days, no questions asked. No subscription, so nothing to cancel.',
  path: '/refund',
});

export default function Refund() {
  return (
    <div className="page">
      <Head>
      <h1 className="sh">refunds, <em>simply</em>.</h1>
      <p className="ss">last updated 26 december 2026.</p>
      </Head>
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
              <li>Once a purchase is refunded, its key stops working.</li>
            </ul>
            <h2 id="x">The refund on X</h2>
            <p>
              Post about abble on X. When the post reaches {reach()} views, email its link to{' '}
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('my abble post')}`}>{SITE.email}</a> from the email you paid
              with. We refund what you paid, and abble stays yours. One per person.
            </p>
            <h2 id="free">A free key for a post on X</h2>
            <p>
              Haven&rsquo;t bought abble? Write your own post about it on X from <Link href="/free">abble.si/free</Link>, with the code we give
              you, and turn on paid partnership. Paste the link to your post there, and you get a code that takes the whole price off one
              license key. Say what you really think: it doesn&rsquo;t have to be praise. There are 25 codes. One per person, and each works
              once, until 30 December 2026, 11:59 pm India time.
            </p>
            <h2>Cancelling</h2>
            <p>
              The 7 free days need no card, so they never turn into a charge.{' '}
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
