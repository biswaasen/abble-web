import Bad from '@/components/home/bad';
import Bar from '@/components/home/bar';
import Hero from '@/components/home/hero';
import How from '@/components/home/how';
import Last from '@/components/home/last';
import Questions from '@/components/home/questions';
import Same from '@/components/home/same';
import Voice from '@/components/home/voice';
import Why from '@/components/home/why';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({ title: SITE.title, description: SITE.description, path: '/' });

export default function Home() {
  return (
    <div className="home">
      <Bar />
      <Hero />
      <Same />
      <How />
      <Bad />
      <Why />
      <Voice />
      <Questions />
      <Last />
    </div>
  );
}
