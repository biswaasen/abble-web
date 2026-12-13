export const PRICING = {
  currency: 'USD',
  price: 2.99,
  refundViews: 2990,
};

export const money = (n) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

export const PRICE = money(PRICING.price);
export const VIEWS = PRICING.refundViews.toLocaleString('en-US');

export const PLANS = [
  {
    id: 'once',
    name: 'abble',
    blurb: 'Everything it does, paid once.',
    price: PRICE,
    per: 'paid once. no subscription.',
    points: [
      'Unlimited dictation in every app',
      'Unlimited meeting recordings, no bot in the call',
      'Speech to text on your Mac, offline',
      'Claude Code in the notch',
      'No cloud plan, nothing extra to buy',
    ],
    join: true,
  },
  {
    id: 'post',
    name: 'Or get it back',
    blurb: 'For people who share what they like.',
    price: `${PRICE} back`,
    per: `when your post about abble on X reaches ${VIEWS} views`,
    points: [
      `Get abble for ${PRICE}`,
      'Post about it on X',
      `At ${VIEWS} views, send us the link`,
      `We refund your ${PRICE}`,
    ],
  },
];

export const RIVALS = [
  { name: 'Wispr Flow', price: '$15 a month, or $144 a year', where: 'In the cloud', source: 'wisprflow.ai/pricing', checked: '11 December 2026', href: '/vs/wispr-flow' },
  { name: 'Superwhisper', price: '$8.49 a month, or $84.99 a year', where: 'On your Mac or in the cloud', source: 'superwhisper.com/docs/billing/plans', checked: '11 December 2026', href: '/vs/superwhisper' },
];
