import { OG_SIZE } from '@/lib/og';
import { imageFor, paramsFor } from '@/lib/post';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'A comparison from abble';
export const generateStaticParams = paramsFor('vs');
export default imageFor('vs');
