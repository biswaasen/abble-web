import { pricing } from '@/lib/pricing';

export default async function Priceline() {
  const { price, deal } = await pricing();
  return (
    <>
      no account needed. use it free for 7 days, or buy it now{' '}
      {deal ? <>at the christmas offer: <b>{deal.price}</b> <s><span className="sr">instead of </span>{price}</s>.</> : <>for {price}.</>}
    </>
  );
}
