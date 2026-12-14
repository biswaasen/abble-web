import { PRICE, QUARTER } from '@/lib/pricing';

export default function Deal({ className = 'deal' }) {
  return (
    <span className={className}>
      <span className="deal-sum">{PRICE} × 3 =</span>
      <s>{QUARTER}</s>
      <b>$0</b>
    </span>
  );
}
