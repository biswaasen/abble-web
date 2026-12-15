import Deal from '@/components/ui/deal';
import XMark from '@/components/ui/xmark';

export default function Offer({ href = '/post' }) {
  return (
    <a className="offer" href={href}>
      <span className="offer-tag"><span aria-hidden="true">🎉</span>money back</span>
      <Deal />
      <span className="offer-go">post on <XMark size={14} /><span className="sr">X</span> ›</span>
    </a>
  );
}
