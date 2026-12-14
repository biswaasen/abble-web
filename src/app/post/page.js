import Copy from '@/components/ui/copy';
import XMark from '@/components/ui/xmark';
import { JsonLd, breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/site';

const STANDARD = {
  title: 'Get 3 months free',
  detail: 'Post about abble on X. Reach 299 views, get 3 months free.',
  button: 'Post',
  url: 'https://x.com/intent/post?url=https%3A%2F%2Fabble.si&via=ogbiswa',
  months: 3,
  views: 299,
  steps: [
    'Post about abble on X with the link.',
    'When it reaches {views} views, paste the link in abble: Settings, Get {months} months free.',
    'We check it by hand and add {months} months, usually within a day.',
  ],
  example: "I've been using abble by @ogbiswa on my Mac: hold fn, talk, and it types anywhere. abble.si",
  rules: ['The post is public and mentions abble.', 'Keep it up for the {months} months.', 'One per person and per X account.'],
};

const kind = (value) => (Array.isArray(value) ? value.length > 0 && value.every((v) => typeof v === 'string') && 'list' : typeof value);
const calm = (text) => text.replace(/(^|[.!?]\s+)([A-Z])(?=[a-z])/g, (_, start, letter) => start + letter.toLowerCase());

async function row() {
  try {
    const response = await fetch(`${SITE.api}/offer`, { next: { revalidate: 300 } });
    return response.ok ? await response.json() : {};
  } catch {
    return {};
  }
}

async function offer() {
  const data = await row();
  const o = Object.fromEntries(Object.entries(STANDARD).map(([key, value]) => [key, kind(data?.[key]) === kind(value) ? data[key] : value]));
  const fill = (text) => text.replaceAll('{views}', o.views.toLocaleString('en-US')).replaceAll('{months}', String(o.months));
  return { ...o, title: fill(o.title), detail: fill(o.detail), button: fill(o.button), example: fill(o.example), steps: o.steps.map(fill), rules: o.rules.map(fill) };
}

export async function generateMetadata() {
  const { title, detail } = await offer();
  return pageMeta({ title, description: detail, path: '/post' });
}

export default async function Post() {
  const { title, detail, button, url, steps, example, rules } = await offer();
  return (
    <div className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: title, path: '/post' }])} />
      <section className="page-hero">
        <div className="wrap">
          <h1 className="sh">{calm(title)}{/[.!?]$/.test(title) ? '' : '.'}</h1>
          <p className="ss">{calm(detail)}</p>
        </div>
      </section>
      <section className="block how">
        <div className="medium">
          <ol className="steps">
            {steps.map((step, i) => (
              <li key={i}>
                <b>{i + 1}</b>
                <p>{calm(step)}</p>
              </li>
            ))}
          </ol>
          <p className="center">
            <a className="gbtn xbtn" href={url} target="_blank" rel="noopener noreferrer">
              <XMark size={17} />{calm(button)}<span className="sr"> on X</span>
            </a>
          </p>
          <div className="example">
            <p>{example}</p>
            <Copy text={example} />
          </div>
          <ul className="rules">
            {rules.map((rule, i) => <li key={i}>{calm(rule)}</li>)}
          </ul>
          <p className="note">questions? <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div>
      </section>
    </div>
  );
}
