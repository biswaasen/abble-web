import { OG_SIZE, ogImage } from '@/lib/og';

export const alt = 'abble for mac: claude writes a lot. abble just tells you.';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogImage({ kicker: 'launching soon', title: 'claude writes a lot. abble just tells you.', cluster: 'agents' });
}
