import { SITE } from '@/lib/site';

export default function manifest() {
  return {
    name: `${SITE.name}: talk in any app`,
    short_name: SITE.name,
    description: SITE.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#fafafa',
    theme_color: '#0a6ef0',
    icons: [
      { src: '/icon192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
