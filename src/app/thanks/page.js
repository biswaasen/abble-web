import Bought from '@/components/ui/bought';
import AppleMark from '@/components/ui/applemark';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';
import Link from 'next/link';

export const metadata = pageMeta({
  title: 'Thanks for backing abble',
  description: 'abble is yours to keep. Go back to abble in your notch.',
  path: '/thanks',
  noindex: true,
});

export default function Thanks() {
  return (
    <div className="page">
      <Bought />
      <section className="page-hero">
        <div className="wrap">
          <img className="app-icon" src="/mascot.png" alt="abble’s app icon" width="96" height="96" />
          <h1 className="sh">thanks for backing <em>abble</em>.</h1>
          <p className="ss">abble opens by itself in your notch in a few seconds. don’t have it yet? download it and sign in with the email you paid with.</p>
          <Link href="/download" className="gbtn get"><AppleMark size={20} />download</Link>
          <p className="fineprint">{SITE.needs}. 7 day money back guarantee.</p>
        </div>
      </section>
    </div>
  );
}
