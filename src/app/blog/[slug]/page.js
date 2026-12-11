import { metadataFor, pageFor, paramsFor } from '@/lib/post';

export const dynamicParams = false;
export const generateStaticParams = paramsFor('blog');
export const generateMetadata = metadataFor('blog');
export default pageFor('blog');
