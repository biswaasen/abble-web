export const PRICING = {
  currency: 'USD',
  price: 9,
};

const LAUNCH = { price: 2.99, ends: '2026-12-30T23:59:00+05:30', day: '2026-12-30' };

export const VIEWS = 1000;

export const PRICE = `$${PRICING.price}`;

export const BET = PRICE;

export const REWARD = 'a free copy for a friend';

export const reach = (views = VIEWS) => (views >= 1000 && views % 1000 === 0 ? `${views / 1000}k` : views.toLocaleString('en-US'));

export function launch() {
  if (!LAUNCH || Date.now() >= Date.parse(LAUNCH.ends)) return null;
  const day = new Date(`${LAUNCH.day}T12:00:00Z`);
  const until = day.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const short = day.toLocaleDateString('en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' }).toLowerCase();
  return { price: `$${LAUNCH.price}`, until, short, ends: LAUNCH.ends, line: `$${LAUNCH.price} launch price until ${until}, then ${PRICE}` };
}

export function left(ms) {
  const m = Math.max(0, Math.floor(ms / 60000));
  const [d, h] = [Math.floor(m / 1440), Math.floor((m % 1440) / 60)];
  if (d > 0) return `${d}d ${h}h`;
  return h > 0 ? `${h}h ${m % 60}m` : `${m % 60}m`;
}

export function now() {
  return launch()?.price ?? PRICE;
}

export function trial() {
  const sale = launch();
  return sale ? `free for 7 days, then ${sale.price} once, down from ${PRICE} until ${sale.until}` : `free for 7 days, then ${PRICE} once`;
}

export const RIVALS = [
  { name: 'Wispr Flow', month: '$15', year: '$144', where: 'in the cloud only', source: 'wisprflow.ai/pricing', checked: '11 December 2026', href: '/vs/wispr-flow' },
  { name: 'Superwhisper', month: '$8.49', year: '$84.99', where: 'on your Mac or in the cloud', source: 'superwhisper.com/docs/billing/plans', checked: '11 December 2026', href: '/vs/superwhisper' },
];
