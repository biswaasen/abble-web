import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Privacy at abble',
  description: 'What abble and abble.si collect, why your voice stays on your Mac, and what we never do with it. In plain words.',
  path: '/privacy',
});

export default function Privacy() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="narrow">
          <h1 className="sh">your voice is <em>yours</em>.</h1>
          <p className="ss">last updated 15 december 2026.</p>
        </div>
      </section>
      <section className="simple">
        <div className="narrow">
          <div className="prose">
            <h2>The app</h2>
            <ul>
              <li>
                <strong>Dictation stays on your Mac.</strong> When you hold fn, abble turns your voice into text on your Mac with an on-device
                speech model, or with Apple&rsquo;s on-device speech engine as a backup. The audio and the text are not sent to us or anyone else,
                so dictation works offline too.
              </li>
              <li>
                <strong>Your words, not your screen.</strong> Your vocabulary list and the names abble learns stay on your Mac. abble never sends
                text from your screen.
              </li>
              <li>
                <strong>Meetings stay on your Mac.</strong> Meeting recordings and transcripts are made on your Mac. They are not sent to us or
                anyone else.
              </li>
              <li>
                <strong>Your account.</strong> You sign in with Google. abble&rsquo;s server keeps your email, your devices and your purchase, to
                run your trial and your copy of abble. It never receives your text or audio. If you post about abble on X to get it free or
                your money back, we keep the link to your post so we can check it.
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
