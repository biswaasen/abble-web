import Signup from '@/components/ui/signup';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Download abble for Mac: Get Early Access',
  description: `abble's private beta opens on ${SITE.betaDate} and it launches on ${SITE.launchDate}. Leave your email to get the download. Needs ${SITE.requirements}.`,
  path: '/download',
});

const STEPS = [
  ['1', 'open abble', 'it settles into your notch. allow the microphone and accessibility when macos asks.'],
  ['fn', 'hold fn and talk', 'click into any text box, hold fn and say it. let go, and it types where your cursor is.'],
  ['2×', 'press fn twice', 'to record a meeting with no bot in the call. claude code’s questions drop from the notch on their own.'],
];

export default function Download() {
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Download', path: '/download' }])} />
      <section className="page-hero download">
        <div className="wrap">
          <img className="app-icon" src="/mascot.png" alt="abble’s app icon" width="96" height="96" />
          <h1 className="sh">abble is almost <em>ready</em>.</h1>
          <p className="ss">
            the private beta opens on {SITE.betaDate.toLowerCase()}, and abble launches for everyone on {SITE.launchDate.toLowerCase()}. leave your
            email and we&rsquo;ll send you the download.
          </p>
          <Signup source="download" cta="get the download" />
          <p className="fineprint">Needs {SITE.requirements}. One email when it&rsquo;s ready, nothing else.</p>
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <h2 className="sh sh-s">three steps, then just <em>talk</em>.</h2>
          <ol className="steps">
            {STEPS.map(([k, t, d]) => (
              <li key={t}>
                <b>{k}</b>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
