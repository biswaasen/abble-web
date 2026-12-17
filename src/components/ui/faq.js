import Link from 'next/link';
import { JsonLd, faqJsonLd } from '@/lib/seo';

export default function Faq({ items }) {
  return (
    <div className="faq">
      <JsonLd data={faqJsonLd(items)} />
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p className={f.india ? 'world' : undefined}>{f.a}{f.link && <> <Link href={f.link[0]}>{f.link[1]} ›</Link></>}</p>
          {f.india && <p className="india">{f.india}</p>}
        </details>
      ))}
    </div>
  );
}
