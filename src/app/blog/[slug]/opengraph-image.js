import { OG_SIZE } from '@/lib/og';
import { imageFor, paramsFor } from '@/lib/post';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'An article from the abble blog';
export const generateStaticParams = paramsFor('blog');
export default imageFor('blog');
