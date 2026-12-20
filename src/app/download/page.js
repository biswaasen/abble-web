import AppleMark from '@/components/ui/applemark';
import Command from '@/components/ui/command';
import Offer from '@/components/ui/offer';
import Priceline from '@/components/ui/priceline';
import Steps from '@/components/ui/steps';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Download abble for Mac',
  description: `Download abble for Mac. Sign in with Google, pay once and hold fn to talk. 7 day money back guarantee. Needs ${SITE.requirements}.`,
  path: '/download',
});

const STEPS = [
  ['1', 'move it to applications', 'open the download and drag abble into your applications folder.'],
  ['2', 'let it open', 'paste the command above into terminal. it’s only needed until abble is notarised by apple.'],
  ['fn', 'sign in, pay once, talk', 'continue with google and pay once. abble opens by itself and walks you through the rest in the notch.'],
];

export default function Download() {
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Download', path: '/download' }])} />
      <section className="page-hero">
        <div className="wrap">
          <img className="app-icon" src="/mascot.png" alt="abble’s app icon" width="96" height="96" />
          <Offer />
          <h1 className="sh">download <em>abble</em>.</h1>
          <p className="ss">it updates itself, so this is the only download you need.</p>
          <a className="gbtn get" href={SITE.download} download>
            <AppleMark size={20} />download for mac
          </a>
          <p className="fineprint"><Priceline /></p>
          <p className="fineprint">then paste this into terminal to let macos open it</p>
          <Command text={SITE.unblock} />
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <h2 className="sh sh-s">three steps, then just <em>talk</em>.</h2>
          <Steps items={STEPS} />
        </div>
      </section>
    </div>
  );
}
