import Head from '@/components/ui/head';
import Link from 'next/link';
import { pricing, reach } from '@/lib/pricing';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Terms of Service',
  description: 'The terms for using abble and buying it: the one-time price, the 7 day money back guarantee, the refund on X and what we each promise. In plain words.',
  path: '/terms',
});

export default async function Terms() {
  const { price } = await pricing();
  return (
    <div className="page">
      <Head>
      <h1 className="sh">the <em>terms</em>.</h1>
      <p className="ss">last updated 1 january 2027.</p>
      </Head>
      <section className="simple">
        <div className="narrow">
          <div className="prose">
            <p>
              These terms apply when you use abble, the Mac app, or buy it on abble.si. abble is made by {SITE.founder}, an independent
              developer. &ldquo;We&rdquo; means abble. By using or buying abble, you agree to these terms.
            </p>
            <h2>Buying abble</h2>
            <ul>
              <li>
                <strong>A license key.</strong> abble needs a license key to work. You get it when you buy, on the page and by email, with no account.
                If you started 7 free days before 1 January 2027, you keep the days you have left.
              </li>
              <li>
                <strong>One payment, no subscription.</strong> You pay once, in US dollars, at the price on the{' '}
                <Link href="/pricing">pricing page</Link>, plus any tax your country charges. It includes every 1.x update.
              </li>
              <li>
                <strong>Who sells it.</strong> Our order process is run by our online reseller, Dodo Payments, which is the merchant of record
                for every order. Dodo Payments handles checkout, payment, tax and invoices, and its terms also apply to your payment.
              </li>
              <li>
                <strong>Your copy.</strong> You get a license key by email. It works on up to 5 Macs and is for your own use. Please don&rsquo;t share,
                resell or work around it.
              </li>
              <li>
                <strong>7 day money back guarantee.</strong> Ask within 7 days of buying and you get a full refund, no questions asked. See the <Link href="/refund">refund policy</Link>.
              </li>
            </ul>
            <h2>The refund on X</h2>
            <p>
              Buy abble and post about it on X. When the post reaches {reach()} views, email its link to {SITE.email} from the email you
              paid with, and we refund what you paid and abble stays yours. The post must be public and about abble. We check
              each post by hand. One per person.
            </p>
            <h2>Using abble</h2>
            <ul>
              <li>abble needs {SITE.requirements}.</li>
              <li>
                Use abble lawfully. You&rsquo;re responsible for what you dictate.
              </li>
              <li>What you dictate stays yours and stays on your Mac. The <Link href="/privacy">privacy page</Link> explains what we keep.</li>
              <li>
                abble works with apps made by others, such as Claude Code. Their own terms apply to them. Claude and Claude Code belong to
                Anthropic; abble isn&rsquo;t made by or affiliated with Anthropic.
              </li>
            </ul>
            <h2>What we promise, and what we can&rsquo;t</h2>
            <ul>
              <li>We work hard to keep abble reliable, but it&rsquo;s provided as it is, without warranties beyond those the law requires.</li>
              <li>
                Speech recognition makes mistakes. Check important text before you send it or let an agent act on it.
              </li>
              <li>
                As far as the law allows, we aren&rsquo;t liable for indirect losses, and our total liability is limited to what you paid
                for abble.
              </li>
              <li>We may turn off keys that abuse the offer or these terms.</li>
            </ul>
            <h2>Changes</h2>
            <p>If we change these terms, we&rsquo;ll post the new version here with a new date.</p>
            <h2>Contact</h2>
            <p>
              Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
