import Link from 'next/link';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="page page-hero" style={{ paddingBottom: 160 }}>
      <div className="wrap">
        <img className="app-icon" src="/mascot.png" alt="" width="96" height="96" />
        <h1 className="sh">nothing here. say that <em>again</em>?</h1>
        <p className="ss">the page you wanted has moved, or never existed.</p>
        <div className="row center" style={{ marginTop: 34 }}>
          <Link href="/" className="gbtn">go home</Link>
          <Link href="/blog" className="gbtn white">read the blog</Link>
        </div>
      </div>
    </section>
  );
}
