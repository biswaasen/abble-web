'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PLANS, PRICING, money } from '@/lib/pricing';
import AppleMark from '@/components/ui/applemark';

export default function Plans() {
  const [yearly, setYearly] = useState(false);
  const off = Math.round((1 - PRICING.pro.yearly / (PRICING.pro.monthly * 12)) * 100);
  return (
    <>
      <div className="seg" role="group" aria-label="Billing period">
        <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
        <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>
          Yearly<em>save {off}%</em>
        </button>
      </div>
      <div className="plans">
        {PLANS.map((p) => {
          const amount = yearly ? p.price.yearly / 12 : p.price.monthly;
          const per = !p.price.monthly
            ? 'Free, no card needed'
            : yearly
              ? `a month, billed ${money(p.price.yearly)} once a year`
              : `a month, or ${money(p.price.yearly)} a year`;
          return (
            <div key={p.id} className="plan">
              <div className="plan-body">
                <h3>{p.name}</h3>
                <p className="blurb">{p.blurb}</p>
                <p className="price">{amount ? money(Math.round(amount * 100) / 100) : '$0'}</p>
                <p className="per">{per}</p>
                <ul>
                  {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
                <Link href="/download" className="gbtn">
                  <AppleMark size={20} />join the beta
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
