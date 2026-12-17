import Link from 'next/link';
import { PRICE, RIVALS, launch } from '@/lib/pricing';

const PING = 'pings you when your agent needs you';

export default function Rivals() {
  const sale = launch();
  return (
    <div className="rivals">
      <div className="rival us">
        <p className="rival-name"><img src="/mascot96.png" alt="" width="24" height="24" />abble</p>
        <p className="rival-price">{sale && <s>{PRICE}</s>}<b>{sale ? sale.price : PRICE}</b>once</p>
        <ul>
          <li className="yes">{PING}<span className="sr">: yes</span></li>
          {sale && <li>launch price until {sale.until}</li>}
          <li>yours to keep, no subscription</li>
          <li>on your Mac, offline too</li>
          <li>pings you when claude code or codex needs you</li>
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
