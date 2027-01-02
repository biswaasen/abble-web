import Link from 'next/link';
import { SITE } from '@/lib/site';

const COLS = [
  {
    title: 'Guides',
    links: [
      ['/blog/how-to-use-dictation-on-mac', 'Dictation on a Mac'],
      ['/blog/claude-code-voice', 'Talk to Claude Code'],
      ['/blog/best-dictation-software', 'Best dictation software'],
      ['/vs/superwhisper-vs-wispr-flow', 'Superwhisper vs Wispr Flow'],
    ],
  },
  {
    title: 'abble',
    links: [
      ['/blog', 'Blog'],
      ['/support', 'Support'],
      ['/privacy', 'Privacy'],
      ['/terms', 'Terms'],
      [`mailto:${SITE.email}`, SITE.email],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <Link href="/" className="foot-brand">
            <img src="/mascot96.png" alt="" width="32" height="32" />
            abble
          </Link>
          <p className="foot-line">launching <em>soon</em>.</p>
        </div>
        <nav className="foot-cols" aria-label="Footer">
          {COLS.map((c) => (
            <div key={c.title}>
              <h4>{c.title.toLowerCase()}</h4>
              <ul>
                {c.links.map(([href, label]) => (
                  <li key={href}>{href.startsWith('/') ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}</li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="wrap foot-base">
        <span>© {new Date().getFullYear()} abble. made by {SITE.founder}.</span>
        <span>for {SITE.requirements}.</span>
      </div>
    </footer>
  );
}
