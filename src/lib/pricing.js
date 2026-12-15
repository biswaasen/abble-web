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
  return { price: `$${LAUNCH.price}`, until, line: `$${LAUNCH.price} launch price until ${until}, then ${PRICE}` };
}

export function trial() {
  const sale = launch();
  return sale ? `free for 7 days. ${sale.line}` : `free for 7 days, then ${PRICE} once`;
}

export const PLANS = [
  {
    id: 'once',
    name: 'abble',
    blurb: 'Everything it does. Pay once, keep it.',
    points: [
      '7 days free, no card',
      'Dictation in every app, on your Mac',
      'Unlimited meeting recordings, no bot in the call',
      'Claude Code in the notch',
      'Works offline, every 1.x update included',
    ],
  },
  {
    id: 'post',
    name: 'or get your money back',
    blurb: `Post about abble on X. Reach ${VIEWS} views and we refund you in full.`,
    deal: true,
    points: [
      'buy abble, then post about it on X with the link',
      `at ${VIEWS} views, paste the link in abble`,
      'we check it by hand and refund you in full, usually within a day',
      'the post stays up, once per person',
    ],
  },
];

export const RIVALS = [
  { name: 'Wispr Flow', month: '$15', year: '$144', where: 'in the cloud only', source: 'wisprflow.ai/pricing', checked: '11 December 2026', href: '/vs/wispr-flow' },
  { name: 'Superwhisper', month: '$8.49', year: '$84.99', where: 'on your Mac or in the cloud', source: 'superwhisper.com/docs/billing/plans', checked: '11 December 2026', href: '/vs/superwhisper' },
];
