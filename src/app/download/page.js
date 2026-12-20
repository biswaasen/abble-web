import Command from '@/components/ui/command';
import Get from '@/components/ui/get';
import Offer from '@/components/ui/offer';
import Priceline from '@/components/ui/priceline';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Download abble for Mac',
  description: `Download abble for Mac. Sign in with Google, pay once and hold fn to talk. 7 day money back guarantee. Needs ${SITE.requirements}.`,
  path: '/download',
});

export default function Download() {
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Download', path: '/download' }])} />
      <section className="page-hero">
        <div className="wrap">
          <img className="app-icon" src="/mascot.png" alt="abble’s app icon" width="96" height="96" />
          <Offer />
          <h1 className="sh">download <em>abble</em>.</h1>
          <p className="ss">copy this line, paste it in terminal and press return. abble installs itself and opens.</p>
          <Command text={SITE.install} />
          <p className="fineprint"><Priceline /></p>
          <Get />
        </div>
      </section>
      <section className="block" id="open">
        <div className="wrap">
          <h2 className="sh sh-s">or install it by <em>hand</em>.</h2>
          <ol className="install">
            <li>
              <b>1</b>
              <h3>move it to applications</h3>
              <p>open the download and drag abble into your applications folder.</p>
            </li>
            <li>
              <b>2</b>
              <h3>let it open</h3>
              <p>open terminal, paste this and press return. you only do this once.</p>
              <Command text={SITE.unblock} />
              <details>
                <summary>why, and can i skip terminal?</summary>
                <p>macos blocks apps that apple hasn’t checked, and it hasn’t checked abble yet. this tells your mac you trust it.</p>
                <p>to skip terminal, open abble and close the warning. then go to system settings, privacy & security, scroll down and click open anyway. your mac asks for your password.</p>
              </details>
            </li>
            <li>
              <b>fn</b>
              <h3>sign in, pay once, talk</h3>
              <p>continue with google and pay once. abble opens by itself and walks you through the rest in the notch.</p>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}
