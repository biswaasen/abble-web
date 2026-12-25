import Link from 'next/link';
import Command from '@/components/ui/command';
import Head from '@/components/ui/head';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Support',
  description: `Need help with abble? Email ${SITE.email} and tell us what happened, or see which agents abble connects to your notch.`,
  path: '/support',
});

const mail = `mailto:${SITE.email}?subject=${encodeURIComponent('abble support')}&body=${encodeURIComponent('what happened:\n\n\nmy mac:')}`;

const AGENTS = ['claude code', 'claude app', 'codex', 'grok build (was cursor)', 'copilot', 'gemini', 'antigravity', 'windsurf', 'devin', 'opencode', 'amp', 'kiro', 'droid', 'cline', 'qwen', 'zed'];

export default function Support() {
  return (
    <div className="page">
      <Head>
      <h1 className="sh">need a <em>hand</em>?</h1>
      <p className="ss">i&rsquo;m biswa, i make abble. email me what happened and which mac you&rsquo;re on.</p>
      <a className="gbtn get" href={mail}>{SITE.email}</a>
      <p className="head-note">
        <a href="#install-yourself">install</a> · <a href="#agents">connect agents</a> · <a href="#dmg">dmg</a> · <Link href="/refund">refunds</Link>
      </p>
      </Head>

      <section className="block" id="install-yourself">
        <div className="wrap">
          <h2 className="sh sh-s">install it <em>yourself</em>.</h2>
          <div className="guide">
            <img className="guide-left" src="/meadow/daisy.webp" alt="" width="240" height="240" />
            <img className="guide-right" src="/meadow/orange.webp" alt="" width="240" height="240" />
            <ol>
              <li>
                <h3>open terminal</h3>
                <p>press these, type terminal, press return.</p>
                <div className="caps"><kbd>⌘</kbd><kbd className="wide">space</kbd></div>
              </li>
              <li className="blue">
                <h3>copy this line</h3>
                <p>and paste it in terminal.</p>
                <Command text={SITE.install} className="tall" label />
              </li>
              <li>
                <h3>press return</h3>
                <p>that&rsquo;s it. i&rsquo;m in your notch.</p>
                <div className="caps"><kbd className="wide">return<i>↩</i></kbd></div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="block fixes">
        <div className="wrap">
          <h2 className="sh sh-s">something <em>off</em>?</h2>
          <div className="fix-grid">
            <div className="fix" id="agents">
              <h3>my agent isn&rsquo;t connected.</h3>
              <p>abble connects these by itself. to do it again, paste the line in terminal, then tell your agent: ping me on abble.</p>
              <ul className="chips">{AGENTS.map((name) => <li key={name}>{name}</li>)}</ul>
              <Command text={SITE.connect} />
            </div>
            <div className="fix" id="dmg">
              <h3>i want the dmg.</h3>
              <p><a href={SITE.download}>download abble.dmg</a>, drag abble to applications, then paste the line in terminal so your mac trusts it.</p>
              <div className="drag" aria-hidden="true">
                <img src="/mascot.png" alt="" width="104" height="104" />
                <svg width="64" height="24" viewBox="0 0 64 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h56M50 3l9 9-9 9" /></svg>
                <svg width="116" height="96" viewBox="0 0 116 96"><path d="M4 16A12 12 0 0 1 16 4h24c4 0 7 2 9 5l4 7h47a12 12 0 0 1 12 12v52a12 12 0 0 1-12 12H16A12 12 0 0 1 4 80z" fill="#0a6ef0" /><path d="M4 34a10 10 0 0 1 10-10h88a10 10 0 0 1 10 10v46a12 12 0 0 1-12 12H16A12 12 0 0 1 4 80z" fill="#4aa6ff" /><path d="M46 72l12-28 12 28M50 63h16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <Command text={SITE.unblock} />
              <p className="fix-note">no terminal? open abble, close the warning, then go to system settings, privacy &amp; security, and click open anyway.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
