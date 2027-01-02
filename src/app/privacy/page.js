import Head from '@/components/ui/head';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Privacy at abble',
  description: 'What abble and abble.si collect, what goes to Groq, what stays on your Mac, and what we never do with it. In plain words.',
  path: '/privacy',
});

export default function Privacy() {
  return (
    <div className="page">
      <Head>
        <h1 className="sh">what goes <em>where</em>.</h1>
        <p className="ss">last updated 2 january 2027.</p>
      </Head>
      <section className="simple">
        <div className="narrow">
          <div className="prose">
            <h2>The new abble, 2.0 and up</h2>
            <p>It isn&rsquo;t out for everyone yet. This is how it works for the people trying it.</p>
            <ul>
              <li>
                <strong>It uses Groq, with your own key.</strong> Groq is the company that runs the AI. abble talks to it straight from your Mac,
                so what you say and read never passes through us. What Groq does with it is in{' '}
                <a href="https://groq.com/privacy-policy" target="_blank" rel="noopener">Groq&rsquo;s own privacy policy</a>.
              </li>
              <li>
                <strong>When you dictate.</strong> abble listens only while you hold the talk key. The recording goes to Groq to become text, with names
                it may hear in it, such as ones you fixed before, ones on your screen or ones from your project.
              </li>
              <li>
                <strong>When Claude answers.</strong> abble reads Claude&rsquo;s answers in Claude Code and in the chats you open in the Claude app, and
                sends them to Groq with the last few messages, to make the short version. While Claude is still working, what you asked goes there too, to say what it is doing. If the voice is on, the short version goes to
                Groq too, and the sound is checked there to follow the words.
              </li>
              <li>
                <strong>Keys and passwords.</strong> abble takes out the ones it recognises before it sends any text. It can miss one.
              </li>
              <li>
                <strong>On your Mac.</strong> Your Groq key, what you dictated and the names abble learns are kept in files on your Mac. A recording
                that couldn&rsquo;t be turned into text is kept there too, so you can try again.
              </li>
              <li>We never sell your data, and we never use your voice or text to train models.</li>
            </ul>
            <h2>The first abble, 1.x</h2>
            <ul>
              <li>
                Dictation runs on your Mac. The audio and the text aren&rsquo;t sent to us or anyone else. What your agents ask stays on your Mac too.
              </li>
              <li>
                If you bought it, Dodo Payments took the payment, and abble&rsquo;s server keeps your email and your purchase. abble sends your
                license key to that server to check it, never your text or audio. If you emailed us your post on X for the refund, we keep that email.
              </li>
            </ul>
            <h2>This website</h2>
            <ul>
              <li>If you join the waitlist, we keep your email, what you said you use Claude for and the time. We use it only to write to you about abble. Ask us and we delete it.</li>
              <li>We count visits with Vercel Web Analytics, which sets no cookies and doesn&rsquo;t identify you. We do not use advertising cookies.</li>
              <li>
                We use Mixpanel to see which pages people open, what they click and how far they scroll, with their browser, rough
                location and the site they came from. It keeps a random number in your browser to tell visits apart, not your name or email.
                It is off if your browser sends Do Not Track. This is only on the website, never in the app.
              </li>
              <li>
                If you got a free key for a post on X while that offer ran, we keep your X handle, the link to your post, the code we gave you and the time.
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
