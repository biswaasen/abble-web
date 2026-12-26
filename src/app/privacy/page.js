import Head from '@/components/ui/head';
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
      <Head>
      <h1 className="sh">your voice is <em>yours</em>.</h1>
      <p className="ss">last updated 26 december 2026.</p>
      </Head>
      <section className="simple">
        <div className="narrow">
          <div className="prose">
            <h2>The app</h2>
            <ul>
              <li>
                <strong>Dictation stays on your Mac.</strong> When you dictate, abble turns your voice into text on your Mac with an on-device
                speech model, or with Apple&rsquo;s on-device speech engine as a backup. It listens only while you hold fn, or while you record a meeting.
                The sound is deleted once it&rsquo;s text. The audio and the text are not sent to us or anyone else,
                so dictation works offline too.
              </li>
              <li>
                <strong>Meetings stay on your Mac too.</strong> A meeting is recorded only when you press start, until you press stop. abble records your
                microphone and your Mac&rsquo;s sound, so it has everyone&rsquo;s voice, and writes the words down on your Mac. The sound and the text
                stay in a folder on your Mac until you delete them. Tell the others before you record.
              </li>
              <li>
                <strong>Your words, not your screen.</strong> The names abble learns when you fix them stay on your Mac. abble never
                sends text from your screen.
              </li>
              <li>
                <strong>No account.</strong> You don&rsquo;t sign in. If you buy abble, Dodo Payments takes the payment, and abble&rsquo;s server
                keeps your email and your purchase. abble sends your license key to that server to check it, never your text or audio. If you email us your post on X for the refund,
                we keep that email so we can check the post.
              </li>
              <li>
                <strong>Your history stays on your Mac.</strong> Recent dictations are saved in files on your Mac so you
                can paste or open them again. You can delete them at any time.
              </li>
              <li>
                <strong>Your agents.</strong> What Claude Code and your other agents ask reaches abble through a local connection on your Mac.
                abble gives your answer back to the agent that asked, and sends nothing anywhere else.
                To connect them, abble adds itself to each agent&rsquo;s own settings on your Mac. You can disconnect any of them in abble.
              </li>
              <li>We never sell your data, and we never use your voice or text to train models.</li>
            </ul>
            <h2>This website</h2>
            <ul>
              <li>We count visits with Vercel Web Analytics, which sets no cookies and doesn&rsquo;t identify you. We do not use advertising cookies.</li>
              <li>
                We use Mixpanel to see which pages people open, what they click and how far they scroll, with their browser, rough
                location and the site they came from. It keeps a random number in your browser to tell visits apart, not your name or email.
                It is off if your browser sends Do Not Track. This is only on the website, never in the app.
              </li>
              <li>
                If you ask for a free key on abble.si/free, we keep your X handle, the link to your post, the code we gave you and the time,
                so each person gets one. A cookie remembers you on that page. We turn your internet address into a scrambled number to limit
                tries, and stop using it after an hour.
              </li>
              <li>We count downloads of abble with the country they come from, and nothing else: no name, email or address.</li>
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
