export const PRICING = {
  currency: 'USD',
  pro: { monthly: 3.99, yearly: 36 },
  free: { wordsPerWeek: 3000, meetingsPerMonth: 3 },
  cloudHours: 25,
  extrasMonths: 3,
  macs: 3,
};

export const money = (n) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

const words = PRICING.free.wordsPerWeek.toLocaleString('en-US');

export const PLANS = [
  {
    id: 'free',
    name: 'Free',
    blurb: 'For trying it out and lighter days.',
    price: { monthly: 0, yearly: 0 },
    points: [
      `${words} words a week`,
      `${PRICING.free.meetingsPerMonth} meeting recordings a month`,
      'Speech to text on your Mac, offline',
      'No bot joins your calls',
      'Works in every app',
      `Claude Code in the notch, free for ${PRICING.extrasMonths} months`,
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    blurb: 'For people who talk more than they type.',
    price: { monthly: PRICING.pro.monthly, yearly: PRICING.pro.yearly },
    featured: true,
    points: [
      'Unlimited dictation',
      'Unlimited meeting recordings',
      `Cloud accuracy mode, up to ${PRICING.cloudHours} hours a month`,
      'Claude Code in the notch, always',
      `Up to ${PRICING.macs} Macs`,
    ],
  },
];

export const RIVALS = [
  { name: 'Wispr Flow', monthly: '$15', yearly: '$144 a year', where: 'In the cloud', offline: false, source: 'wisprflow.ai/pricing', checked: '11 December 2026', href: '/vs/wispr-flow' },
  { name: 'Superwhisper', monthly: '$8.49', yearly: '$84.99 a year', where: 'On your Mac or in the cloud', offline: true, source: 'superwhisper.com/docs/billing/plans', checked: '11 December 2026', href: '/vs/superwhisper' },
];

export const COMPARE = [
  ['Dictation into any app', `${words} words a week`, 'Unlimited'],
  ['Speech to text on your Mac, works offline', true, true],
  ['Your own words and replacements', true, true],
  ['Dictation history', true, true],
  ['Meeting recording and transcripts', `${PRICING.free.meetingsPerMonth} a month`, 'Unlimited'],
  ['Cloud accuracy mode', false, `Up to ${PRICING.cloudHours} hours a month`],
  ['Claude Code questions and permissions in the notch', `Free for ${PRICING.extrasMonths} months`, true],
  ['Email and notifications on the notch', 'Coming soon', 'Coming soon'],
  ['Macs', '1', String(PRICING.macs)],
];
