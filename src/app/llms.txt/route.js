import { CLUSTERS, getAll, pathOf } from '@/lib/content';
import { PRICE } from '@/lib/pricing';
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
- Hold fn to dictate into any app. The audio goes to abble's cloud to be turned into text and isn't kept. Offline, dictation runs on the Mac with Apple's speech engine.
- Press fn twice to record a meeting. No bot joins the call, and the transcript stays on the Mac.
- Claude Code's questions, permission requests and plans drop from the notch as cards. Answer with a click or by holding fn and speaking; risky commands still need a click.
- Price: free for 7 days, then ${PRICE} a month, the same price everywhere. Cancel anytime. A public post about abble on X that reaches 299 views gets 3 months free. Includes 60 hours of dictation a month, unlimited meeting recordings and Claude Code in the notch.
- Post offer: post about abble on X in your own words; once it reaches 299 views, paste the link into abble. abble checks it by hand and adds 3 months free, usually within a day. The post must stay up for the 3 months. Once per person and per X account.
- Word prizes: at 100,000, 500,000 and 1,000,000 words dictated, counted on abble's server, you get a month free each time. Your name goes on the wall only if you add one.
- Available now: download, sign in with Google, free for 7 days.
- Planned, not built yet: AI clean-up of dictation, AI meeting summaries, email in the notch.
- Contact: ${SITE.email}

## Pages

- [Home](${SITE.url}/): what abble does
- [Pricing](${SITE.url}/pricing): ${PRICE} a month, 3 months free for a post on X, and how it compares with other apps
- [Teams](${SITE.url}/teams): abble for teams, and how to book a call
- [Download](${SITE.url}/download): the download, install steps and requirements
- [Get 3 months free](${SITE.url}/post): how to post about abble on X for 3 months free, with a post to copy
- [The wall](${SITE.url}/wall): people who said 100,000, 500,000 and 1,000,000 words with abble
- [Privacy](${SITE.url}/privacy): where audio and text go
- [Blog](${SITE.url}/blog) and [comparisons](${SITE.url}/vs)

${groups}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
