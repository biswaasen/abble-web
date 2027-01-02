import { CLUSTERS, getAll, pathOf } from '@/lib/content';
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

- abble is launching soon. There is nothing to download or buy on this site yet. People can join the waitlist on the home page.
- Platform: ${SITE.requirements}. Mac only.
- When Claude answers, in Claude Code or the Claude app, abble shows a short version of it: what is done, what is missing and what to do next, in simple words. It can read it aloud, in English or Hinglish.
- Hold fn in any app, talk and let go: the words are typed where the cursor is. One hold can last up to 10 minutes.
- Speech and the short versions are made by Groq, in the cloud, so abble needs a connection.
- The first abble (1.x), which showed agents' questions in the notch, is no longer sold. License keys for it keep working.
- Contact: ${SITE.email}

## Pages

- [Home](${SITE.url}/): what abble does, and the waitlist
- [Support](${SITE.url}/support): who to email
- [Privacy](${SITE.url}/privacy): what goes to Groq, what stays on the Mac and what the server keeps
- [Terms](${SITE.url}/terms): the terms, and refunds for the first abble
- [Blog](${SITE.url}/blog)

${groups}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
