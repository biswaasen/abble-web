import Link from 'next/link';
import { SITE } from '@/lib/site';

const COLS = [
  {
    title: 'abble',
    links: [
      ['/#claude-code', 'Agents'],
      ['/#dictation', 'Dictation'],
      ['/#meetings', 'Meetings'],
      ['/pricing', 'Pricing'],
      ['/teams', 'Teams'],
      ['/download', 'Download'],
    ],
  },
  {
    title: 'Compare',
    links: [
      ['/vs/wispr-flow', 'abble vs Wispr Flow'],
      ['/vs/superwhisper', 'abble vs Superwhisper'],
      ['/vs/superwhisper-vs-wispr-flow', 'Superwhisper vs Wispr Flow'],
      ['/blog/wispr-flow-alternatives', 'Wispr Flow alternatives'],
      ['/blog/wispr-flow-pricing', 'Wispr Flow pricing'],
    ],
  },
  {
    title: 'Guides',
    links: [
      ['/blog/how-to-use-dictation-on-mac', 'Dictation on a Mac'],
      ['/blog/best-dictation-software', 'Best dictation software'],
      ['/blog/claude-code-voice', 'Talk to Claude Code'],
      ['/blog/ai-note-taker', 'AI note takers without bots'],
      ['/blog/zoom-transcription', 'Transcribe a Zoom call'],
      ['/blog/silent-speech', 'Silent speech research'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['/blog', 'Blog'],
      ['/vs', 'Comparisons'],
      ['/privacy', 'Privacy'],
      [`mailto:${SITE.email}`, SITE.email],
      [`mailto:${SITE.support}`, SITE.support],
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
          <p className="foot-line">talk to <em>Claude Code</em>.<br /> type less everywhere else.</p>
        </div>
        <nav className="foot-cols" aria-label="Footer">
          {COLS.map((c) => (
            <div key={c.title}>
              <h4>{c.title.toLowerCase()}</h4>
              <ul>
                {c.links.map(([href, label]) => (
                  <li key={href}>{href.startsWith('mailto:') ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>}</li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="wrap foot-base">
        <span>© {new Date().getFullYear()} abble. made by {SITE.founder}.</span>
        <span>needs {SITE.requirements}.</span>
      </div>
    </footer>
  );
}
