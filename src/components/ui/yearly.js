import { YEARLY } from '@/lib/pricing';

export default function Yearly() {
  return (
    <p className="yearly">
      {YEARLY.map((r) => <span key={r.name}><img src={r.icon} alt="" width="22" height="22" />{r.name} <s>{r.year}/yr</s></span>)}
    </p>
  );
}
