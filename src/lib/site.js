export const SITE = {
  name: 'abble',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://abble.si').replace(/\/$/, ''),
  email: 'biswa@abble.si',
  description:
    "abble is a Mac app for people who talk to Claude. Hold fn and talk in any app, let go, and it's typed. Claude writes a long answer, and abble tells you what matters, out loud too. Launching soon.",
  founder: 'Biswa',
  requirements: 'macOS 26 or later on a Mac with Apple silicon',
};
