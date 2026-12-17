import { PRICE, india } from '@/lib/pricing';

export default function Cost() {
  const deal = india();
  return (
    <>
      {deal && <span className="india">{deal.price}</span>}
      <span className={deal ? 'world' : undefined}>{PRICE}</span>
    </>
  );
}
