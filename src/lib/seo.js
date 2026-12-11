import { SITE } from '@/lib/site';
import { PRICING } from '@/lib/pricing';

export function pageMeta({ title, description, path, type = 'website', noindex = false }) {
  const withBrand = `${title} | ${SITE.name}`.length <= 60;
  return {
    title: withBrand ? title : { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: `${SITE.url}${path}`, siteName: SITE.name, type },
    twitter: { card: 'summary_large_image', title, description },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        email: SITE.email,
        logo: `${SITE.url}/icon512.png`,
        description: SITE.description,
        founder: { '@type': 'Person', name: SITE.founder },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        alternateName: ['abble for Mac', 'tryabble'],
        publisher: { '@id': `${SITE.url}/#organization` },
        inLanguage: 'en',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE.url}/#app`,
        name: 'abble',
        applicationCategory: 'ProductivityApplication',
        operatingSystem: 'macOS 26 or later',
        description: SITE.description,
        url: SITE.url,
        image: `${SITE.url}/icon512.png`,
        publisher: { '@id': `${SITE.url}/#organization` },
        offers: [
          { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: PRICING.currency },
          { '@type': 'Offer', name: 'Pro, monthly', price: String(PRICING.pro.monthly), priceCurrency: PRICING.currency },
          { '@type': 'Offer', name: 'Pro, yearly', price: String(PRICING.pro.yearly), priceCurrency: PRICING.currency },
        ],
      },
    ],
  };
}

export function faqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE.url}${it.path}` })),
  };
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
