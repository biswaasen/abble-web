import Link from 'next/link';
import { PRICE, YEAR, RIVALS } from '@/lib/pricing';

export default function Rivals() {
  return (
    <div className="rivals">
      <div className="rival us">
        <p className="rival-name"><img src="/mascot96.png" alt="" width="24" height="24" />abble</p>
        <p className="rival-price"><b>{PRICE}</b>a month</p>
        <ul>
          <li>{YEAR} over a year</li>
          <li>in the cloud, or on your Mac offline</li>
          <li>Claude Code and meeting notes included</li>
        </ul>
      </div>
      {RIVALS.map((r) => (
        <div key={r.name} className="rival">
          <p className="rival-name"><Link href={r.href}>{r.name}</Link></p>
          <p className="rival-price"><b>{r.month}</b>a month</p>
          <ul>
            <li>{r.year} a year</li>
            <li>{r.where}</li>
          </ul>
        </div>
      ))}
    </div>
  );
}
