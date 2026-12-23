import Link from 'next/link';
import Command from '@/components/ui/command';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Support',
  description: `Need help with abble? Email ${SITE.email} and tell us what happened, or connect the Claude app, Grok Build (was Cursor) and Codex to your notch.`,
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

      <section className="block" id="agents">
        <div className="narrow">
          <h2 className="sh sh-s">connect your <em>agents</em>.</h2>
          <p className="ss">the install command does it for you. already have abble, or a new agent? paste this in terminal.</p>
          <Command text={SITE.connect} className="one" />
          <p className="note">claude code, the claude app, codex and grok build (was cursor).<br />then tell your agent: ping me on abble.</p>
        </div>
      </section>
    </div>
  );
}
