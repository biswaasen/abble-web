import Hero from '@/components/home/hero';
import Reads from '@/components/home/reads';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'abble: hold fn and talk in any app on your Mac',
  description: SITE.description,
  path: '/',
});

export default function Home() {
  return (
    <div className="home">
      <Hero />
      <Reads />
    </div>
  );
}
