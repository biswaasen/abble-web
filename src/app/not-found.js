import Link from 'next/link';
import Head from '@/components/ui/head';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="page">
      <Head>
        <img className="app-icon" src="/mascot.png" alt="" width="96" height="96" />
        <h1 className="sh">nobody wrote anything here.</h1>
        <div className="cta">
          <Link href="/" className="gbtn">go home</Link>
        </div>
      </Head>
    </div>
  );
}
