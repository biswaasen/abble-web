import { CLUSTERS, getAll, pathOf } from '@/lib/content';
import { PRICE, VIEWS } from '@/lib/pricing';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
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
- Hold fn to dictate into any app. Speech to text runs on the Mac with Apple's on-device engine by default, so it works offline. Cloud speech is optional, with your own Groq key.
- Press fn twice to record a meeting. No bot joins the call, and the transcript stays on the Mac.
- Claude Code's questions, permission requests and plans drop from the notch as cards. Answer with a click or by holding fn and speaking; risky commands still need a click.
- Price: ${PRICE}, paid once. No subscription, no cloud plan, nothing extra to buy. Unlimited dictation, meetings and Claude Code in the notch are included.
- Refund: post about abble on X; when the post reaches ${VIEWS} views, send the link to ${SITE.email} and the ${PRICE} is refunded.
- Private beta opens ${SITE.betaDate}; public launch ${SITE.launchDate}.
- Planned, not built yet: AI clean-up of dictation, AI meeting summaries, email in the notch.
- Contact: ${SITE.email}

## Pages

- [Home](${SITE.url}/): what abble does
- [Pricing](${SITE.url}/pricing): ${PRICE} paid once, the X refund, and how it compares with other apps
- [Teams](${SITE.url}/teams): abble for teams, and how to book a call
- [Download](${SITE.url}/download): join the beta, and requirements
- [Privacy](${SITE.url}/privacy): where audio and text go
- [Blog](${SITE.url}/blog) and [comparisons](${SITE.url}/vs)

${groups}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
