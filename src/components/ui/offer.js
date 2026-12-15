import Price from '@/components/ui/price';
import XMark from '@/components/ui/xmark';
import { VIEWS, now } from '@/lib/pricing';

export default function Offer({ href = '/post' }) {
  return (
    <a className="offer" href={href}>
      <Price className="offer-tag" was={now()} now="$0" />
      <span className="offer-go">post on <XMark size={14} /><span className="sr">X</span><span className="offer-reach">· reach <b>{VIEWS}</b> views</span>›</span>
    </a>
  );
}
