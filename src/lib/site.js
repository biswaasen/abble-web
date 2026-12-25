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
  post: `https://x.com/intent/post?text=${encodeURIComponent("abble pings you in your mac's notch when claude code needs you. answer with a click or your voice 🤯\n\nposting this for a free key 🔑\n\nhttps://abble.si")}`,
  claim: `mailto:biswa@abble.si?subject=${encodeURIComponent('my free abble key')}&body=${encodeURIComponent('hi biswa, here is the link to my post on x:\n\n')}`,
  handoff: `mailto:?subject=${encodeURIComponent('abble for my Mac')}&body=${encodeURIComponent('https://abble.si')}`,
};

export const PROMPT = `Install abble on this Mac for me. It's a small app that shows your questions in my Mac's notch, so I can answer with a click or my voice.

1. Check that this Mac has macOS 26 or later and Apple silicon.
2. Look over https://abble.si/install.sh, then run it: ${SITE.install}
   It puts abble in Applications, adds it to the settings of the AI agents on this Mac, and opens it.
3. Tell me when abble is in my notch.

If you can't run commands here, tell me to open Terminal, paste the line from step 2 and press return.`;
