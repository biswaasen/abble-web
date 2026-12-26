import { CLUSTERS, getAll, pathOf } from '@/lib/content';
import { TRIAL, once, pricing, reach } from '@/lib/pricing';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';
export const revalidate = 300;

export async function GET() {
  const { price, deal } = await pricing();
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
- Other agents that support MCP, such as the Claude app, Codex and Grok Build (formerly Cursor), can send a question, an approval, a plan or a note to the notch too. The Terminal install command connects every agent it finds on the Mac. To connect them later: \`${SITE.connect}\`. For any other MCP client, add \`${SITE.mcp}\` as a server. They choose when to ask; abble doesn't read their own prompts.
- When several agents need you, their cards wait in one pile, one at a time.
- Hold fn to dictate into any app. Dictation runs on the Mac with an on-device speech model, with Apple's speech engine as a backup, so it works offline. The audio and text never leave the Mac.
- One hold of fn can last up to 10 minutes. It hears the Mac's microphone only.
- Fix a misheard name in the text box, and abble learns the spelling. What it learns stays on the Mac.
- Price: ${once(price, deal)}, yours forever with all 1.x updates. Not a subscription. 7 day money back guarantee. Prices are in US dollars.
- Free key: write your own post about abble on X and paste its link on ${SITE.url}/free to get a code for a free license key. 25 in all, one per person, until 30 December 2026.
- Refund on X: buy abble and post about it on X. When the post reaches ${reach()} views, email its link to ${SITE.email} from the email you paid with, and what you paid is refunded, usually within a day. One per person.
- No account and no sign in. abble's server keeps purchases, never your text or audio.
- Available now: download it. ${TRIAL} Buy it once on abble.si and paste the license key from the email into abble. One key works on 5 Macs.
- Planned, not built yet: AI clean-up of dictation, email in the notch.
- Contact: ${SITE.email}

## Pages

- [Home](${SITE.url}/): what abble does
- [Pricing](${SITE.url}/pricing): ${once(price, deal)}, and how it compares with other apps
- [Free](${SITE.url}/free): a free key for a post on X
- [Teams](${SITE.url}/teams): abble for teams, and how to book a call
- Install, for an agent with a shell on the Mac: run \`${SITE.install}\`. It puts abble in Applications, adds it to the settings of the AI agents it finds, and opens it. Or download [abble.dmg](${SITE.download})
- [Support](${SITE.url}/support): who to email, and how to connect other agents
- [Refunds](${SITE.url}/refund): the 7 day money back guarantee, and the refund on X at ${reach()} views
- [Privacy](${SITE.url}/privacy): what stays on the Mac and what the server keeps
- [Blog](${SITE.url}/blog) and [comparisons](${SITE.url}/vs)

${groups}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
