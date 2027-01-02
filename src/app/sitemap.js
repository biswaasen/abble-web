import { getAll, pathOf } from '@/lib/content';
import { SITE } from '@/lib/site';

export default function sitemap() {
  const posts = [...getAll('vs'), ...getAll('blog')];
  const latest = posts.reduce((d, p) => ((p.updated || p.date) > d ? p.updated || p.date : d), '2026-12-11');
  const pages = [
    { path: '/', priority: 1, changeFrequency: 'weekly', lastModified: '2027-01-02' },
    { path: '/blog', priority: 0.8, changeFrequency: 'weekly', lastModified: latest },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly', lastModified: '2027-01-02' },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly', lastModified: '2027-01-02' },
    { path: '/support', priority: 0.3, changeFrequency: 'yearly', lastModified: '2027-01-02' },
  ];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p.path === '/' ? '' : p.path}`, lastModified: p.lastModified, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...posts.map((p) => ({
      url: `${SITE.url}${pathOf(p)}`,
      lastModified: p.updated || p.date,
      changeFrequency: 'monthly',
      priority: p.kind === 'vs' ? 0.8 : 0.7,
    })),
  ];
}
