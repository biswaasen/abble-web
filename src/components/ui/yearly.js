import { RIVALS } from '@/lib/pricing';

export default function Yearly() {
  return (
    <p className="yearly"><img src="/apps/wispr.png" alt="" width="22" height="22" />wispr flow <s>{RIVALS[0].year}/yr</s></p>
  );
}
