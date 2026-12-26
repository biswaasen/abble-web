import Yearly from '@/components/ui/yearly';

export default function Offer({ price }) {
  return (
    <aside className="offer">
      <p><i aria-hidden="true">🎉</i>launch offer <b>{price}</b>, lifetime</p>
      <Yearly />
    </aside>
  );
}
