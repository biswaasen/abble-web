import { VIEWS } from '@/lib/pricing';

export default function Deal({ className = 'deal' }) {
  return (
    <span className={className}>
      <span className="deal-sum">reach</span>
      <b>{VIEWS}</b>
      <span>views</span>
    </span>
  );
}
