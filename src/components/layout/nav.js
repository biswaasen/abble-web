import Link from 'next/link';

export default function Nav() {
  return (
    <header className="top">
      <Link href="/" className="brand">
        <img src="/mascot96.png" alt="" width="36" height="36" />abble
      </Link>
    </header>
  );
}
