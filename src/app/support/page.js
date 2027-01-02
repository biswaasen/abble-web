import Head from '@/components/ui/head';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Support',
  description: `Need help with abble? Email ${SITE.email} and tell us what happened and which Mac you are on.`,
  path: '/support',
});

const mail = `mailto:${SITE.email}?subject=${encodeURIComponent('abble support')}&body=${encodeURIComponent('what happened:\n\n\nmy mac:')}`;

export default function Support() {
  return (
    <div className="page">
      <Head>
        <h1 className="sh">need a <em>hand</em>?</h1>
        <p className="ss">i&rsquo;m biswa, i make abble. email me what happened and which mac you&rsquo;re on.</p>
        <a className="gbtn get" href={mail}>{SITE.email}</a>
        <p className="head-note">bought the first abble? your key still works. email me for anything.</p>
      </Head>
    </div>
  );
}
