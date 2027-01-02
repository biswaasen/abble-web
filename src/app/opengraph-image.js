import { OG_SIZE, ogImage } from '@/lib/og';

export const alt = 'abble for Mac: hold fn and talk in any app. let go, it’s typed.';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogImage({ kicker: 'Launching soon', title: 'hold fn and talk in any app. let go, it’s typed.', cluster: 'agents' });
}
