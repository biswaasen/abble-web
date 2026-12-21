import { SITE } from '@/lib/site';

const VIEWS = 1000;

const money = (value) => typeof value === 'string' && value.length <= 12 && /^\D{0,4}\d[\d.,]*$/.test(value);

const day = (ends) => new Date(ends).toLocaleDateString('en-US', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' }).toLowerCase();

export async function pricing() {
  const response = await fetch(`${SITE.api}/price`, { next: { revalidate: 300 } });
  const { price, deal } = response.ok ? await response.json() : {};
  if (!money(price)) throw new Error('pricing');
  const live = money(deal?.price) && Date.parse(deal.ends) > Date.now();
  return { price, deal: live ? { price: deal.price, ends: deal.ends, short: day(deal.ends) } : null };
}

export const once = (price, deal) => (deal ? `${deal.price} once until ${deal.short}, then ${price} once` : `${price} once`);

export const paid = (price, deal) => (deal ? deal.price : price);

export const reach = () => (VIEWS % 1000 === 0 ? `${VIEWS / 1000}k` : VIEWS.toLocaleString('en-US'));

export function left(ms) {
  const hours = Math.max(1, Math.floor(ms / 3600000));
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  const days = Math.floor(hours / 24);
  return `${days} ${days === 1 ? 'day' : 'days'}`;
}

export const RIVALS = [
  { name: 'Wispr Flow', month: '$15', year: '$144', where: 'in the cloud only', source: 'wisprflow.ai/pricing', checked: '11 December 2026', href: '/vs/wispr-flow' },
  { name: 'Superwhisper', month: '$8.49', year: '$84.99', where: 'on your Mac or in the cloud', source: 'superwhisper.com/docs/billing/plans', checked: '11 December 2026', href: '/vs/superwhisper' },
];
