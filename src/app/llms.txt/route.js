import { CLUSTERS, getAll, pathOf } from '@/lib/content';
import { pricing, reach } from '@/lib/pricing';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';
export const revalidate = 300;

export async function GET() {
  const { price } = await pricing();
  const posts = [...(await getAll('blog')), ...(await getAll('vs'))];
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
- Price: free for 7 days, no card. Then ${price} once, yours forever with all 1.x updates. No subscription. Prices are in US dollars.
- Refund on X: buy abble, then post about abble on X with a short screen recording. When the post reaches ${reach()} views, email the link to ${SITE.email} from the email you sign in to abble with. It's checked by hand, usually within a day, and what you paid is refunded. The post must be public, mention abble and stay up. One per person.
- abble's server keeps your account, devices and purchase, never your text or audio.
- Available now: download, sign in with Google, free for 7 days.
- Planned, not built yet: AI clean-up of dictation, email in the notch.
- Contact: ${SITE.email}

## Pages

- [Home](${SITE.url}/): what abble does
- [Pricing](${SITE.url}/pricing): free for 7 days, then ${price} once, and how it compares with other apps
- [Teams](${SITE.url}/teams): abble for teams, and how to book a call
- [Download](${SITE.url}/download): the download, install steps and requirements
- [Refund on X](${SITE.url}/post): post about abble on X; at ${reach()} views your ${price} is refunded, with a post to copy
- [Privacy](${SITE.url}/privacy): what stays on the Mac and what the server keeps
- [Blog](${SITE.url}/blog) and [comparisons](${SITE.url}/vs)

${groups}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
