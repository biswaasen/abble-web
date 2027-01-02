import Image from 'next/image';

export default function Banner({ post }) {
  return (
    <div className="banner">
      <Image className="backdrop" src={post.banner} alt="" width={2240} height={880} unoptimized preload sizes="(max-width: 734px) 100vw, 1120px" />
    </div>
  );
}
