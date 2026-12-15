import Image from 'next/image';
import Cut from '@/components/ui/cut';

const NOTCH = {
  listen: { kind: 'listen', src: '/notch/talk.png', w: 1240, h: 256, x: 324, y: 0, cw: 592, ch: 76, r: 18, width: '30%' },
  rec: { kind: 'rec', src: '/notch/rec.png', w: 1240, h: 256, x: 284, y: 0, cw: 672, ch: 76, r: 18, width: '34%' },
  ask: { kind: 'ask', src: '/panels/question.png', w: 1240, h: 840, x: 161, y: 14, cw: 918, ch: 723, r: 68, width: '38%' },
};

const notchFor = (cluster) => (cluster === 'meetings' ? NOTCH.rec : cluster === 'agents' ? NOTCH.ask : NOTCH.listen);

export default function Banner({ post }) {
  const n = notchFor(post.cluster);
  return (
    <div className="banner">
      <Image className="backdrop" src={post.banner} alt="" width={2240} height={880} unoptimized preload sizes="(max-width: 734px) 100vw, 1120px" />
      <Cut {...n} alt="" className={`banner-notch ${n.kind}`} sizes="(max-width: 734px) 60vw, 420px" />
    </div>
  );
}
