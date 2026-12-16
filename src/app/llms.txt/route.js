import { CLUSTERS, getAll, pathOf } from '@/lib/content';
import { PRICE, VIEWS, launch } from '@/lib/pricing';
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
- Hold fn to dictate into any app. Dictation runs on the Mac with an on-device speech model, with Apple's speech engine as a backup, so it works offline. The audio and text never leave the Mac.
- Press fn twice to record a meeting. No bot joins the call, and the recording and transcript never leave the Mac.
- Claude Code's questions, permission requests and plans drop from the notch as cards. Answer with a click or by holding fn and speaking; risky commands still need a click.
- Price: ${PRICE}, once. A one-time purchase, yours to keep, with every 1.x update. No subscription. One price in US dollars for everyone. Free for 7 days first, no card.
${sale ? `- ${sale.line}.\n` : ''}- $0 for a post: post about abble on X in your own words with the link. When the post reaches ${VIEWS} views, email the link to ${SITE.email} from the email you sign in to abble with. It's checked by hand, usually within a day. If you haven't bought abble, it's yours for life; if you have, you get 100% back, any time. The post must be public, mention abble and stay up. One per person and per X account.
- abble's server keeps your account, devices and purchase, never your text or audio.
- Available now: download, sign in with Google, free for 7 days.
- Planned, not built yet: AI clean-up of dictation, AI meeting summaries, email in the notch.
- Contact: ${SITE.email}

## Pages

- [Home](${SITE.url}/): what abble does
- [Pricing](${SITE.url}/pricing): pay once, or get abble for $0 with a post on X, and how it compares with other apps
- [Teams](${SITE.url}/teams): abble for teams, and how to book a call
- [Download](${SITE.url}/download): the download, install steps and requirements
- [Get abble for $0](${SITE.url}/post): post about abble on X; at ${VIEWS} views it's yours for life, or buyers get 100% back, with a post to copy
- [Privacy](${SITE.url}/privacy): what stays on the Mac and what the server keeps
- [Blog](${SITE.url}/blog) and [comparisons](${SITE.url}/vs)

${groups}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
