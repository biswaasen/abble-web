import Bought from '@/components/ui/bought';
import { pageMeta } from '@/lib/seo';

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
          <p className="ss">you can close this tab. abble updates in your notch within a few seconds.</p>
        </div>
      </section>
    </div>
  );
}
