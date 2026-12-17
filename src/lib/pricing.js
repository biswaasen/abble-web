export const PRICING = {
  currency: 'USD',
  price: 9,
};

const LAUNCH = { price: 2.99, ends: '2026-12-30' };

export const VIEWS = 1000;

export const PRICE = `$${PRICING.price}`;

export const BET = PRICE;

export const REWARD = '[reward]';

export const reach = (views = VIEWS) => (views >= 1000 && views % 1000 === 0 ? `${views / 1000}k` : views.toLocaleString('en-US'));

export function launch() {
  if (!LAUNCH || new Date().toISOString().slice(0, 10) > LAUNCH.ends) return null;
  const day = new Date(`${LAUNCH.ends}T12:00:00Z`);
  const until = day.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const short = day.toLocaleDateString('en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' }).toLowerCase();
  return { price: `$${LAUNCH.price}`, until, short, ends: `${LAUNCH.ends}T23:59:59Z`, line: `$${LAUNCH.price} launch price until ${until}, then ${PRICE}` };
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
