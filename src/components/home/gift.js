import Link from 'next/link';

export default function Gift() {
  return (
    <aside className="gift">
      <p><i aria-hidden="true">🎁</i>write a post, get a key.</p>
      <Link className="act white" href="/free">get abble free</Link>
    </aside>
  );
}
