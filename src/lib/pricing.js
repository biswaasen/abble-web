import { SITE } from '@/lib/site';

const VIEWS = 1000;

const money = (value) => typeof value === 'string' && value.length <= 12 && /^\D{0,4}\d[\d.,]*$/.test(value);

export async function pricing() {
  const response = await fetch(`${SITE.api}/price`, { next: { revalidate: 300 } });
  const { price, deal } = response.ok ? await response.json() : {};
  if (!money(price)) throw new Error('pricing');
  return { price, deal: money(deal?.price) ? { price: deal.price } : null };
}

export const once = (price, deal) => `${paid(price, deal)} once`;

export const paid = (price, deal) => (deal ? deal.price : price);

export const TRIAL = 'No account needed: use it free for 7 days, or buy it right away.';

export const reach = () => (VIEWS % 1000 === 0 ? `${VIEWS / 1000}k` : VIEWS.toLocaleString('en-US'));

export const RIVALS = [
  { name: 'Wispr Flow', month: '$15', year: '$144', where: 'in the cloud only', source: 'wisprflow.ai/pricing', checked: '11 December 2026', href: '/vs/wispr-flow' },
  { name: 'Superwhisper', month: '$8.49', year: '$84.99', where: 'on your Mac or in the cloud', source: 'superwhisper.com/docs/billing/plans', checked: '11 December 2026', href: '/vs/superwhisper' },
];
