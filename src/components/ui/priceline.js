import { pricing } from '@/lib/pricing';

export default async function Priceline() {
  const price = await pricing();
  return (
    <>
      <span className="free">7 days free, no account</span> or buy it now{' '}
      for <b>{price}</b>, once.
    </>
  );
}
