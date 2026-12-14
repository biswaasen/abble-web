export const PRICING = {
  currency: 'USD',
  price: 2.99,
};

export const PRICE = `$${PRICING.price}`;
export const QUARTER = `$${(PRICING.price * 3).toFixed(2)}`;
export const MONTHLY = `${PRICE} a month`;
export const YEAR = `$${(PRICING.price * 12).toFixed(2)}`;

export const WALL = 'or say 100,000 words: a month free and your name on the wall';

export const PLANS = [
  {
    id: 'monthly',
    name: 'abble',
    blurb: 'Everything it does, one plan.',
    price: PRICE,
    per: 'a month, for everyone. cancel anytime.',
    points: [
      '7 days free, no card',
      '60 hours of dictation a month, in every app',
      'Unlimited meeting recordings, no bot in the call',
      'Fast cloud speech, works offline too',
      'Claude Code in the notch',
    ],
    join: true,
  },
  {
    id: 'post',
    name: 'or post about it',
    blurb: '3 months free, once your post on X reaches 299 views.',
    deal: true,
    points: [
      'post about abble on X with the link',
      'at 299 views, paste the link into abble',
      'we check it and add the 3 months, usually within a day',
      'keep it up for the 3 months, once per person',
    ],
  },
];

export const RIVALS = [
  { name: 'Wispr Flow', month: '$15', year: '$144', where: 'in the cloud only', source: 'wisprflow.ai/pricing', checked: '11 December 2026', href: '/vs/wispr-flow' },
  { name: 'Superwhisper', month: '$8.49', year: '$84.99', where: 'on your Mac or in the cloud', source: 'superwhisper.com/docs/billing/plans', checked: '11 December 2026', href: '/vs/superwhisper' },
];
