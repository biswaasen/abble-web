import { BET } from '@/lib/pricing';

export default function Offer({ href = '/pricing#bet' }) {
  return (
    <a className="offer" href={href}>bet {BET} on yourself, get it all back ›</a>
  );
}
