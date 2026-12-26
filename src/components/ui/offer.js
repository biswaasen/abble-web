export default function Offer({ price, was }) {
  return (
    <aside className="offer">
      <p><i aria-hidden="true">🎉</i>{was ? 'launch offer' : 'only'} <b>{price}</b>{was && <s><span className="sr">instead of </span>{was}</s>}</p>
      <p>lifetime, no signups</p>
    </aside>
  );
}
