import Bought from '@/components/ui/bought';
import AppleMark from '@/components/ui/applemark';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Thanks for buying abble',
  description: 'abble is yours to keep. Paste your key into abble.',
  path: '/thanks',
  noindex: true,
});

export default function Thanks() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="narrow">
          <img className="app-icon" src="/mascot.png" alt="abble’s app icon" width="96" height="96" />
          <h1 className="sh">thanks for buying <em>abble</em>.</h1>
          <Bought />
          <a href="/download" className="gbtn get"><AppleMark size={20} />install abble<span className="go" aria-hidden="true">→</span></a>
          <p className="fineprint">{SITE.needs}. 7 day money back guarantee. one key works on 5 macs.</p>
        </div>
      </section>
    </div>
  );
}
