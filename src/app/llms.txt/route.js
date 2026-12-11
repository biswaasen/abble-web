import { CLUSTERS, getAll, pathOf } from '@/lib/content';
import { PRICING, money } from '@/lib/pricing';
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
- Hold fn to dictate into any app. Speech to text runs on the Mac with Apple's on-device engine by default, so it works offline. Cloud speech is optional.
- Press fn twice to record a meeting. No bot joins the call, and the transcript stays on the Mac.
- Claude Code's questions, permission requests and plans drop from the notch as cards. Answer with a click or by holding fn and speaking; risky commands still need a click.
- Free: ${PRICING.free.wordsPerWeek.toLocaleString('en-US')} words a week, ${PRICING.free.meetingsPerMonth} meeting recordings a month, Claude Code in the notch for ${PRICING.extrasMonths} months.
- Pro: ${money(PRICING.pro.monthly)} a month or ${money(PRICING.pro.yearly)} a year. Unlimited dictation and meetings, optional cloud accuracy mode up to ${PRICING.cloudHours} hours a month, up to ${PRICING.macs} Macs.
- Private beta opens ${SITE.betaDate}; public launch ${SITE.launchDate}.
- Planned, not built yet: AI clean-up of dictation, AI meeting summaries, email in the notch.
- Contact: ${SITE.email}

## Pages

- [Home](${SITE.url}/): what abble does
- [Pricing](${SITE.url}/pricing): Free and Pro, and how they compare with other apps
- [Teams](${SITE.url}/teams): abble for teams, and how to book a call
- [Download](${SITE.url}/download): join the beta, and requirements
- [Privacy](${SITE.url}/privacy): where audio and text go
- [Blog](${SITE.url}/blog) and [comparisons](${SITE.url}/vs)

${groups}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
