import Link from 'next/link';
import Head from '@/components/ui/head';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Terms of Service',
  description: 'The terms for using abble, and what stays the same if you bought the first one: your key, refunds and what we each promise. In plain words.',
  path: '/terms',
});

export default function Terms() {
  return (
    <div className="page">
      <Head>
        <h1 className="sh">the <em>terms</em>.</h1>
        <p className="ss">last updated 2 january 2027.</p>
      </Head>
      <section className="simple">
        <div className="narrow">
          <div className="prose">
            <p>
              These terms apply when you use abble, the Mac app. abble is made by {SITE.founder}, an independent
              developer. &ldquo;We&rdquo; means abble. By using abble, you agree to these terms.
            </p>
            <h2>Using abble</h2>
            <ul>
              <li>abble needs {SITE.requirements}.</li>
              <li>
                The new abble, 2.0 and up, is launching soon. If you&rsquo;re trying it early, expect rough edges. It works with your own Groq key,
                and Groq&rsquo;s terms, limits and prices apply to that key.
              </li>
              <li>Use abble lawfully. You&rsquo;re responsible for what you dictate.</li>
              <li>What you dictate stays yours. The <Link href="/privacy">privacy page</Link> explains what is sent and what we keep.</li>
              <li>
                abble works with apps made by others, such as Claude. Their own terms apply to them. Claude and Claude Code belong to
                Anthropic; abble isn&rsquo;t made by or affiliated with Anthropic.
              </li>
            </ul>
            <h2 id="bought">If you bought the first abble</h2>
            <ul>
              <li><strong>It stays yours.</strong> Your license key works on up to 5 Macs and includes every 1.x update. Please don&rsquo;t share, resell or work around it.</li>
              <li>
                <strong>7 day money back guarantee.</strong> Email {SITE.email} within 7 days of buying, from the email you paid with, or use the link
                in your receipt. You get a full refund, no questions asked, and the key stops working. If the law where you live gives you longer, you get longer.
              </li>
              <li>
                <strong>The refund on X.</strong> Post about abble on X. When the post reaches 1k views, email us its link from the email you
                paid with. We refund what you paid and abble stays yours. The post must be public and about abble. One per person.
              </li>
              <li>
                <strong>Who sold it.</strong> Dodo Payments was the merchant of record for every order, and its terms also apply to your payment. Refunds go
                back to the card or account you paid with. Your bank may take 5 to 10 business days to show it.
              </li>
              <li>It was one payment, not a subscription, so there&rsquo;s nothing to cancel.</li>
            </ul>
            <h2>What we promise, and what we can&rsquo;t</h2>
            <ul>
              <li>We work hard to keep abble reliable, but it&rsquo;s provided as it is, without warranties beyond those the law requires.</li>
              <li>
                AI makes mistakes, in what it hears and in what it sums up. Check important text before you send it, and read Claude&rsquo;s own answer
                before you act on something that matters.
              </li>
              <li>
                As far as the law allows, we aren&rsquo;t liable for indirect losses, and our total liability is limited to what you paid
                for abble.
              </li>
              <li>We may turn off keys that abuse these terms.</li>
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
