import Link from 'next/link';
import Head from '@/components/ui/head';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="page">
      <Head>
        <img className="app-icon" src="/mascot.png" alt="" width="96" height="96" />
        <h1 className="sh">nothing here. say that <em>again</em>?</h1>
        <p className="ss">the page you wanted has moved, or never existed.</p>
        <div className="cta">
          <Link href="/" className="gbtn">go home</Link>
          <Link href="/blog" className="gbtn white">read the blog</Link>
        </div>
      </Head>
    </div>
  );
}
