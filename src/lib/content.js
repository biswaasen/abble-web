import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { paid, pricing } from '@/lib/pricing';

const ROOT = path.join(process.cwd(), 'content');
const PUBLIC = path.join(process.cwd(), 'public');

export const CLUSTERS = {
  silent: 'Silent speech research',
  rivals: 'Wispr Flow and rivals',
  mac: 'Mac dictation',
  apps: 'Dictation apps',
  agents: 'Voice and AI agents',
  meetings: 'Meetings without bots',
  india: 'India and Hindi',
  work: 'Productivity and accessibility',
};

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'" };

const plain = (html) =>
  html.replace(/<[^>]+>/g, '').replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (m, e) => {
    if (ENTITIES[e.toLowerCase()]) return ENTITIES[e.toLowerCase()];
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return m;
  });

const anchor = (s) => plain(s).toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const minutes = (words) => Math.max(3, Math.round(words / 230));

function image(dir, kind, key) {
  const file = `/${dir}/${kind}/${key}.webp`;
  if (!fs.existsSync(path.join(PUBLIC, file))) throw new Error(`missing ${file}`);
  return file;
}

function load(kind, file) {
  const key = file.replace(/\.md$/, '');
  const { data, content } = matter(fs.readFileSync(path.join(ROOT, kind, file), 'utf8'));
  return {
    ...data,
    kind,
    key,
    content,
    readingMinutes: minutes(content.split(/\s+/).filter(Boolean).length),
    cover: image('covers', kind, key),
    banner: image('banners', kind, key),
  };
}

function files(kind) {
  const dir = path.join(ROOT, kind);
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')) : [];
}

const live = (p) => !p.draft && p.date <= new Date().toISOString().slice(0, 10);

const newestFirst = (a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

function fill(value, price) {
  if (typeof value === 'string') return value.replaceAll('{price}', price);
  if (Array.isArray(value)) return value.map((v) => fill(v, price));
  if (value && typeof value === 'object' && !(value instanceof Date)) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, price)]));
  }
  return value;
}

export async function getAll(kind) {
  const { price, deal } = await pricing();
  return files(kind)
    .map((f) => load(kind, f))
    .filter(live)
    .map(({ content, ...p }) => fill(p, paid(price, deal)))
    .sort(newestFirst);
}

function render(content) {
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    return `<h${depth} id="${anchor(text)}">${text}</h${depth}>`;
  };
  renderer.link = function ({ href, title, tokens }) {
    const text = this.parser.parseInline(tokens);
    const t = title ? ` title="${title}"` : '';
    const external = /^https?:\/\//.test(href) && !href.includes('abble.si');
    return external ? `<a href="${href}"${t} target="_blank" rel="noopener">${text}</a>` : `<a href="${href}"${t}>${text}</a>`;
  };
  renderer.table = function (token) {
    return `<div class="table-wrap">${marked.Renderer.prototype.table.call(this, token)}</div>`;
  };
  return marked.parse(content, { renderer, async: false });
}

export async function getOne(kind, slug) {
  const post = files(kind)
    .map((f) => load(kind, f))
    .find((p) => p.slug === slug && live(p));
  if (!post) return null;
  const { price, deal } = await pricing();
  const { content, ...rest } = post;
  return fill({ ...rest, html: render(content) }, paid(price, deal));
}

export const pathOf = (p) => `/${p.kind}/${p.slug}`;

export const topicOf = (p) => (p.kind === 'vs' ? 'comparison' : CLUSTERS[p.cluster] || 'blog');

export const niceDate = (d) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const ogBackground = (cluster) => path.join(PUBLIC, 'og', `${CLUSTERS[cluster] ? cluster : 'rivals'}.jpg`);
