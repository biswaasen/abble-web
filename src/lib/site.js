export const SITE = {
  name: 'abble',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://abble.si').replace(/\/$/, ''),
  api: process.env.NEXT_PUBLIC_API || 'https://abble.abbleapp.workers.dev',
  email: 'biswa@abble.si',
  title: 'abble: a friend who reads claude for you',
  description:
    'claude writes a lot. abble reads it and tells you what\u2019s done and what\u2019s missing, in simple words. a mac app, launching soon. join the waitlist.',
  founder: 'Biswa',
  requirements: 'macOS 26 or later on a Mac with Apple silicon',
};
