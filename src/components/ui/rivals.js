import Link from 'next/link';
import { RIVALS, pricing } from '@/lib/pricing';

const amount = (text) => Number(text.replace(/[^\d.]/g, ''));
const TOP = Math.max(...RIVALS.map((r) => amount(r.year)));

const Year = ({ cost }) => (
  <>
    <b>{cost}</b>
    <i className="vs-bar" style={{ '--share': `${(amount(cost) / TOP) * 100}%` }} />
  </>
);

const Mark = ({ yes }) => (
  <span className={yes ? 'vs-mark yes' : 'vs-mark'}>
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d={yes ? 'M2.5 6.4l2.4 2.4 4.6-5.2' : 'M3 3l6 6M9 3l-6 6'} /></svg>
    <span className="sr">{yes ? 'yes' : 'no'}</span>
  </span>
);

export default async function Rivals() {
  const { price, deal } = await pricing();
  const now = deal ? deal.price : price;
  return (
    <div className="vs">
      <table>
        <thead>
          <tr>
            <td />
            <th scope="col" className="us"><span><img src="/mascot96.png" alt="" width="26" height="26" />abble</span></th>
            {RIVALS.map((r) => <th key={r.name} scope="col"><Link href={r.href}>{r.name}</Link></th>)}
          </tr>
        </thead>
        <tbody>
          <tr className="vs-price">
            <th scope="row">price</th>
            <td className="us">
              <b>{now}</b>{deal && <s><span className="sr">regular </span>{price}</s>}
              <small>once{deal && ', christmas offer'}</small>
            </td>
            {RIVALS.map((r) => <td key={r.name}><b>{r.month}</b><small>a month</small></td>)}
          </tr>
          <tr className="vs-year">
            <th scope="row">cost for a year</th>
            <td className="us"><Year cost={now} /></td>
            {RIVALS.map((r) => <td key={r.name}><Year cost={r.year} /></td>)}
          </tr>
          <tr>
            <th scope="row">pings you when your agent needs you</th>
            <td className="us"><Mark yes /></td>
            {RIVALS.map((r) => <td key={r.name}><Mark /></td>)}
          </tr>
          <tr>
            <th scope="row">where it runs</th>
            <td className="us">on your Mac, offline too</td>
            {RIVALS.map((r) => <td key={r.name}>{r.where}</td>)}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
