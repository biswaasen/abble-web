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
          <p className="ss">last updated 11 december 2026. abble is in private beta, so this page will grow before launch.</p>
        </div>
      </section>
      <section className="simple">
        <div className="narrow">
          <div className="prose">
            <h2>The app</h2>
            <ul>
              <li>
                <strong>Dictation and meeting transcripts run on your Mac</strong> by default, using Apple&rsquo;s on-device speech engine.
                Your audio is not sent to us or anyone else in that mode.
              </li>
              <li>
                <strong>Optional cloud speech.</strong> If you choose to use a cloud speech service (today, Groq with your own API key; later,
                cloud accuracy mode on Pro), the audio of that dictation is sent to that service to be turned into text. It is off until you
                turn it on.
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
              <li>If you join the beta, we keep your email, the page you signed up on, and your country, to send you the download and launch news. You can ask us to delete it at any time.</li>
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
