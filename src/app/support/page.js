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

const server = JSON.stringify({ mcpServers: { abble: { command: SITE.mcp, args: ['mcp'] } } });

const AGENTS = [
  ['codex', 'paste this in terminal.', `codex mcp add abble -- ${SITE.mcp} mcp`],
  ['grok build (was cursor)', 'paste this in the file ~/.cursor/mcp.json, then restart grok build.', server],
  ['claude app', 'open settings, then developer, then edit config. paste this, then restart claude.', server],
];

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
          <h2 className="sh sh-s">connect your other <em>agents</em>.</h2>
          <p className="ss">claude code connects from abble&rsquo;s settings. for the rest, add abble once.</p>
          <ul className="links">
            {AGENTS.map(([name, how, text]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{how}</p>
                <Command text={text} />
              </li>
            ))}
          </ul>
          <p className="note">already have other servers in that file? add only the abble part. then tell your agent: ping me on abble when you need me.</p>
        </div>
      </section>
    </div>
  );
}
