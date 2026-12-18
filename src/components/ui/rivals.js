import Link from 'next/link';
import { RIVALS, pricing } from '@/lib/pricing';

const PING = 'pings you when your agent needs you';

export default async function Rivals() {
  const { price, deal } = await pricing();
  return (
    <div className="rivals">
      <div className="rival us">
        <p className="rival-name"><img src="/mascot96.png" alt="" width="24" height="24" />abble</p>
        <p className="rival-price">
          {deal && <span className="india"><s><span className="sr">regular </span>{price}</s><b>{deal.price}</b></span>}
          <b className={deal ? 'world' : undefined}>{price}</b>once
        </p>
        <ul>
          <li className="yes">{PING}<span className="sr">: yes</span></li>
          {deal && <li className="india">launch price, ends {deal.short}</li>}
          <li>yours forever, no subscription</li>
          <li>on your Mac, offline too</li>
          <li>pings you when claude code needs you</li>
        </ul>
      </div>
      {RIVALS.map((r) => (
        <div key={r.name} className="rival">
          <p className="rival-name"><Link href={r.href}>{r.name}</Link></p>
          <p className="rival-price"><b>{r.month}</b>a month</p>
          <ul>
            <li className="no">{PING}<span className="sr">: no</span></li>
            <li>{r.year} a year</li>
            <li>{r.where}</li>
          </ul>
        </div>
      ))}
    </div>
  );
}
