import { metadataFor, pageFor, paramsFor } from '@/lib/post';

export const dynamicParams = false;
export const generateStaticParams = paramsFor('vs');
export const generateMetadata = metadataFor('vs');
export default pageFor('vs');
