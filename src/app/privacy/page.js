import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Privacy at abble',
  description: 'What abble and abble.si collect, where your voice goes, and what we never do with it. In plain words.',
  path: '/privacy',
});

export default function Privacy() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="narrow">
          <h1 className="sh">your voice is <em>yours</em>.</h1>
          <p className="ss">last updated 14 december 2026.</p>
        </div>
      </section>
      <section className="simple">
        <div className="narrow">
          <div className="prose">
            <h2>The app</h2>
            <ul>
              <li>
                <strong>Dictation goes to abble&rsquo;s cloud.</strong> When you hold fn, the audio of that dictation is sent to abble&rsquo;s
                server, which uses Groq to turn it into text and sends the text back. abble doesn&rsquo;t keep the audio or the text. When
                you&rsquo;re offline, dictation runs on your Mac with Apple&rsquo;s on-device speech engine instead.
              </li>
              <li>
                <strong>Your words, not your screen.</strong> With the audio, abble sends your vocabulary list and the names it has learned, so
                they&rsquo;re spelled right. It never sends text from your screen.
              </li>
              <li>
                <strong>Meetings stay on your Mac.</strong> Meeting recordings and transcripts are made on your Mac with Apple&rsquo;s on-device
                speech engine. They are not sent to us or anyone else.
              </li>
              <li>
                <strong>Your account.</strong> You sign in with Google. We keep your email, your Mac&rsquo;s name and how many minutes and
                words you dictate, to run your trial, plan and word prizes. We count the words, not keep them. If you add a name to the wall,
                it&rsquo;s shown at abble.si/wall until you remove it.
              </li>
              <li>
                <strong>Your history stays on your Mac.</strong> Recent dictations and meeting transcripts are saved in files on your Mac so you
                can paste or open them again. You can delete them at any time.
              </li>
              <li>
                <strong>Claude Code.</strong> Claude Code&rsquo;s questions reach abble through a local connection on your Mac. They are not sent
                anywhere.
              </li>
              <li>We never sell your data, and we never use your voice or text to train models.</li>
            </ul>
            <h2>This website</h2>
            <ul>
              <li>We count visits with Vercel Web Analytics, which sets no cookies and doesn&rsquo;t identify you. We do not use advertising cookies.</li>
            </ul>
            <h2>Contact</h2>
            <p>
              Questions or deletion requests: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
