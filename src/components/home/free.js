import Link from 'next/link';
import Deal from '@/components/ui/deal';
import XMark from '@/components/ui/xmark';
import { WALL } from '@/lib/pricing';

export default function Free() {
  return (
    <section className="free" id="free">
      <div className="wrap">
        <div className="free-card">
          <span className="free-tag">🎉 3 months free</span>
          <h2>post about abble.<br /><em>pay nothing.</em></h2>
          <Deal className="deal big" />
          <Link className="gbtn xbtn" href="/post"><XMark size={17} />post</Link>
          <p className="free-how">post about abble on X with the link. when it gets 299 views, paste it in abble. we check it and add 3 months free. once per person.</p>
          <p className="free-how"><Link href="/wall">{WALL} ›</Link></p>
        </div>
      </div>
    </section>
  );
}
