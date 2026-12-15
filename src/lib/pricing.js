export const PRICING = {
  currency: 'USD',
  price: 9,
};

const LAUNCH = { price: 2.99, ends: '2026-12-30' };

export const VIEWS = 999;

export const PRICE = `$${PRICING.price}`;

export function launch() {
  if (!LAUNCH || new Date().toISOString().slice(0, 10) > LAUNCH.ends) return null;
  const until = new Date(`${LAUNCH.ends}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  return { price: `$${LAUNCH.price}`, until, ends: `${LAUNCH.ends}T23:59:59Z`, line: `$${LAUNCH.price} launch price until ${until}, then ${PRICE}` };
}

export function now() {
  return launch()?.price ?? PRICE;
}

export function trial() {
  const sale = launch();
  return sale ? `free for 7 days, then ${sale.price} once, down from ${PRICE} until ${sale.until}` : `free for 7 days, then ${PRICE} once`;
}

export const PAY = [
  'yours to keep, every 1.x update',
  'dictation in every app, offline',
  'meeting notes, no bot in the call',
  'claude code in the notch',
];

export const POST = [
  'everything in abble, for life',
  'post on X, in your own words',
  `at ${VIEWS} views, paste the link in abble`,
  'bought already? you get 100% back',
];

export const RIVALS = [
  { name: 'Wispr Flow', month: '$15', year: '$144', where: 'in the cloud only', source: 'wisprflow.ai/pricing', checked: '11 December 2026', href: '/vs/wispr-flow' },
  { name: 'Superwhisper', month: '$8.49', year: '$84.99', where: 'on your Mac or in the cloud', source: 'superwhisper.com/docs/billing/plans', checked: '11 December 2026', href: '/vs/superwhisper' },
];
