import Claim from '@/components/free/claim';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Get abble free',
  description: 'Write your own post about abble on X and get a license key for free. Say what you really think. One per person, until 30 December.',
  path: '/free',
});

export default function Free() {
  return (
    <div className="page">
      <section className="buy air claim mp-no-track">
        <h1 className="sh">get abble <em>free.</em></h1>
        <p className="ss">write a post about abble. get a key. until 30 dec.</p>
        <Claim />
      </section>
    </div>
  );
}
