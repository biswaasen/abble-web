import { pricing } from '@/lib/pricing';

export default async function Priceline() {
  const { price, deal } = await pricing();
  return (
    <>
      <span className="free">7 days free, no account</span> or buy it now{' '}
      {deal ? <>for <b>{deal.price}</b> <s><span className="sr">instead of </span>{price}</s>, once.</> : <>for <b>{price}</b>, once.</>}
    </>
  );
}
