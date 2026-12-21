import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Support',
  description: `Need help with abble? Email ${SITE.email} and tell us what happened.`,
  path: '/support',
});

const mail = `mailto:${SITE.email}?subject=${encodeURIComponent('abble support')}&body=${encodeURIComponent('what happened:\n\n\nmy mac:')}`;

export default function Support() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="narrow">
          <h1 className="sh">need a <em>hand</em>?</h1>
          <p className="ss">i&rsquo;m biswa, i make abble. email me what happened and which mac you&rsquo;re on.</p>
          <a className="gbtn get" href={mail}>{SITE.email}</a>
          <p className="install-fine">
            <Link href="/download">install again</Link> · <Link href="/refund">refunds</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
