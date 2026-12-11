import { OG_SIZE, ogImage } from '@/lib/og';

export const alt = 'abble: the fastest way to talk to your AI agents, all from the fn key on your Mac';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogImage({ kicker: 'For Mac', title: 'The fastest way to talk to your AI agents, all from the fn key.', cluster: 'agents' });
}
