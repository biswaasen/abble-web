import { pricing } from '@/lib/pricing';

export default async function Priceline() {
  const price = await pricing();
  return (
    <>
      <b>{price}</b>, once. 7 day money back guarantee.
    </>
  );
}
