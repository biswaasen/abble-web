import { OG_SIZE, ogImage } from '@/lib/og';

export const alt = 'abble: talk to Claude Code, type less everywhere else, all from the fn key on your Mac';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogImage({ kicker: 'For Mac', title: 'Talk to Claude Code. Type less everywhere else.', cluster: 'agents' });
}
