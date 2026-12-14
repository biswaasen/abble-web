import { OG_SIZE, ogImage } from '@/lib/og';

export const alt = 'abble for Mac: keep watching YouTube, abble pings you when your agent needs you';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogImage({ kicker: 'For Mac', title: 'Keep watching YouTube. abble pings you when your agent needs you.', cluster: 'agents' });
}
