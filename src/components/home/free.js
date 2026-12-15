import Link from 'next/link';
import Deal from '@/components/ui/deal';
import XMark from '@/components/ui/xmark';
import { VIEWS } from '@/lib/pricing';

export default function Free() {
  return (
    <section className="free" id="free">
      <div className="wrap">
        <div className="free-card">
          <span className="free-tag">🎉 money back</span>
          <h2>post about abble.<br /><em>get your money back.</em></h2>
          <Deal className="deal big" />
          <Link className="gbtn xbtn" href="/post"><XMark size={17} />post</Link>
          <p className="free-how">buy abble, then post about it on X with the link. when it reaches {VIEWS} views, paste the link in abble. we check it by hand and refund you in full, usually within a day. once per person.</p>
        </div>
      </div>
    </section>
  );
}
