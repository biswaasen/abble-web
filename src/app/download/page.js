import AppleMark from '@/components/ui/applemark';
import Command from '@/components/ui/command';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Download abble for Mac',
  description: `Download abble, free for 14 days. Sign in with Google and hold fn to talk. Needs ${SITE.requirements}.`,
  path: '/download',
});

const STEPS = [
  ['1', 'move it to applications', 'open the download and drag abble into your applications folder.'],
  ['2', 'let it open', 'paste the command above into terminal. it’s only needed until abble is notarised by apple.'],
  ['fn', 'sign in and talk', 'continue with google, allow accessibility, then hold fn in any text box and talk.'],
];

export default function Download() {
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Download', path: '/download' }])} />
      <section className="page-hero">
        <div className="wrap">
          <img className="app-icon" src="/mascot.png" alt="abble’s app icon" width="96" height="96" />
          <h1 className="sh">download <em>abble</em>.</h1>
          <p className="ss">free for 14 days. it updates itself, so this is the only download you need.</p>
          <a className="gbtn get" href={SITE.download} download>
            <AppleMark size={20} />download for mac
          </a>
          <p className="fineprint">then paste this into terminal to let macos open it</p>
          <Command text={SITE.unblock} />
          <p className="fineprint">Needs {SITE.requirements}.</p>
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
