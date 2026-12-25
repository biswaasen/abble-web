import { Analytics } from '@vercel/analytics/next';
import Nav from '@/components/layout/nav';
import Footer from '@/components/layout/footer';
import Track from '@/components/layout/track';
import { paid, pricing } from '@/lib/pricing';
import { SITE } from '@/lib/site';
import { JsonLd, siteJsonLd } from '@/lib/seo';
import './globals.css';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "abble: Answer AI Agents and Dictate from Your Mac's Notch",
    template: '%s | abble',
  },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: '/' },
  openGraph: { siteName: SITE.name, type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export const viewport = { themeColor: '#0b7fe6' };

export const revalidate = 600;

export default async function RootLayout({ children }) {
  const prices = await pricing();
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap" />
      </head>
      <body>
        <JsonLd data={siteJsonLd(prices)} />
        <Nav />
        <main>{children}</main>
        <Footer price={paid(prices.price, prices.deal)} />
        <Track />
        <Analytics />
      </body>
    </html>
  );
}
