import Link from 'next/link';
import { TESTIMONIALS, photo } from '@/lib/testimonials';
import WinBar from '@/components/home/winbar';
import { paid, pricing, reach } from '@/lib/pricing';

export default async function Love() {
  const { price, deal } = await pricing();
  return (
    <section className="love" id="love">
      <div className="wrap">
        <h2 className="sh">post on x, get a <em>100% refund</em>.</h2>
        <p className="ss">
          buy abble, post about it, hit {reach()} views, get your {paid(price, deal)} back.{' '}
          <Link href="/refund#x">how it works ›</Link>
        </p>
        <ul className="says">
          {TESTIMONIALS.map((t) => (
            <li key={t.handle}>
              <WinBar />
              <div className="who" aria-hidden="true">
                <img src={photo(t)} alt="" width="40" height="40" loading="lazy" />
                <span><b>{t.name}</b><i>@{t.handle}</i></span>
              </div>
              <p>{t.quote}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
