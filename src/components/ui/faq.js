import { JsonLd, faqJsonLd } from '@/lib/seo';

export default function Faq({ items }) {
  return (
    <div className="faq">
      <JsonLd data={faqJsonLd(items)} />
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
