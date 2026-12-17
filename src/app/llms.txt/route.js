import { CLUSTERS, getAll, pathOf } from '@/lib/content';
import { BET, launch, now, reach } from '@/lib/pricing';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const sale = launch();
  const posts = [...getAll('blog'), ...getAll('vs')];
  const line = (p) => `- [${p.title}](${SITE.url}${pathOf(p)}): ${p.description}`;
  const groups = Object.entries(CLUSTERS)
    .map(([key, name]) => ({ name, posts: posts.filter((p) => p.cluster === key) }))
    .filter((g) => g.posts.length)
    .map((g) => `## ${g.name}\n\n${g.posts.map(line).join('\n')}`)
    .join('\n\n');

  const body = `# abble

> ${SITE.description}

Key facts:

- Platform: ${SITE.requirements}. Mac only.
- Claude Code's questions, permission requests and plans drop from the notch as cards. Answer with a click or by holding fn and speaking; risky commands still need a click.
- Hold fn to dictate into any app. Dictation runs on the Mac with an on-device speech model, with Apple's speech engine as a backup, so it works offline. The audio and text never leave the Mac.
- Price: free for 7 days, no card. Then pick one: ${now()} once, yours to keep with every 1.x update, or ${BET} as a bet on yourself. No subscription. One price in US dollars for everyone.
${sale ? `- ${sale.line}.\n` : ''}- The ${BET} bet: pay ${BET}, then post about abble on X in your own words with the link. When the post reaches ${reach()} views, email the link to ${SITE.email} from the email you sign in to abble with. It's checked by hand, usually within a day, and all ${BET} is refunded. The post must be public, mention abble and stay up. One per person and per X account.
- abble's server keeps your account, devices and purchase, never your text or audio.
- Available now: download, sign in with Google, free for 7 days.
- Planned, not built yet: AI clean-up of dictation, email in the notch.
- Contact: ${SITE.email}

## Pages

- [Home](${SITE.url}/): what abble does
- [Pricing](${SITE.url}/pricing): free for 7 days, then ${now()} once or a ${BET} bet on yourself, and how it compares with other apps
- [Teams](${SITE.url}/teams): abble for teams, and how to book a call
- [Download](${SITE.url}/download): the download, install steps and requirements
- [Bet on yourself](${SITE.url}/post): post about abble on X; at ${reach()} views the ${BET} bet is refunded in full, with a post to copy
- [Privacy](${SITE.url}/privacy): what stays on the Mac and what the server keeps
- [Blog](${SITE.url}/blog) and [comparisons](${SITE.url}/vs)

${groups}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
