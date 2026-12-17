export const PRICING = {
  currency: 'USD',
  price: 14.99,
};

const INDIA = { price: 4.99, ends: '2026-12-30T23:59:00+05:30', day: '2026-12-30' };

const VIEWS = 1000;

export const PRICE = `$${PRICING.price}`;

export const reach = () => (VIEWS % 1000 === 0 ? `${VIEWS / 1000}k` : VIEWS.toLocaleString('en-US'));

export function india() {
  if (Date.now() >= Date.parse(INDIA.ends)) return null;
  const day = new Date(`${INDIA.day}T12:00:00Z`);
  const short = day.toLocaleDateString('en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' }).toLowerCase();
  return { price: `$${INDIA.price}`, short, ends: INDIA.ends };
}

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
