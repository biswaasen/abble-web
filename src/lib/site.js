export const SITE = {
  name: 'abble',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://abble.si').replace(/\/$/, ''),
  email: 'biswa@abble.si',
  description:
    "abble pings you in your Mac's notch when your AI agent needs you. Claude Code's questions, commands and plans drop from the notch: answer with a click, or hold fn and talk. Dictation runs on your Mac, so you can talk back in any app.",
  founder: 'Biswa',
  requirements: 'macOS 26 or later on a Mac with Apple silicon',
  needs: 'macOS 26 or later, apple silicon',
  download: 'https://abble.abbleapp.workers.dev/abble.dmg',
  api: (process.env.ABBLE_API || 'https://abble.abbleapp.workers.dev').replace(/\/$/, ''),
  hunt: 'https://www.producthunt.com/posts/abble',
  install: 'curl -fsSL https://abble.si/install.sh | sh',
  connect: 'curl -fsSL https://abble.si/connect.sh | sh',
  mcp: '/Applications/abble.app/Contents/MacOS/abble mcp',
  unblock: 'xattr -cr /Applications/abble.app && open -a abble',
  handoff: `mailto:?subject=${encodeURIComponent('abble for my Mac')}&body=${encodeURIComponent('https://abble.si/download')}`,
};
