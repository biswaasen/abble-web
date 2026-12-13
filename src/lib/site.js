export const SITE = {
  name: 'abble',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://abble.si').replace(/\/$/, ''),
  email: 'hello@abble.si',
  support: 'support@abble.si',
  description:
    "abble lets you talk to Claude Code and type less everywhere else, all from the fn key: hold it to dictate into any app, press it twice to record a meeting with no bot in the call, and answer Claude Code's questions, commands and plans from your Mac's notch.",
  founder: 'Biswa',
  requirements: 'macOS 26 or later on a Mac with Apple silicon',
  download: 'https://abble.abbleapp.workers.dev/abble.zip',
  unblock: 'xattr -cr /Applications/abble.app && open -a abble',
};
