import Image from 'next/image';
import Cut from '@/components/ui/cut';

const NOTCH = {
  listen: { kind: 'listen', src: '/notch/listening.png', w: 760, h: 150, x: 84, y: 0, cw: 592, ch: 76, r: 18, width: '30%' },
  rec: { kind: 'rec', src: '/notch/recording.png', w: 592, h: 76, x: 0, y: 0, cw: 592, ch: 76, r: 18, width: '30%' },
  ask: { kind: 'ask', src: '/panels/claude.png', w: 1240, h: 564, x: 161, y: 14, cw: 918, ch: 447, r: 68, width: '38%' },
};

const notchFor = (cluster) => (cluster === 'meetings' ? NOTCH.rec : cluster === 'agents' ? NOTCH.ask : NOTCH.listen);

export default function Banner({ post, priority = false }) {
  const n = notchFor(post.cluster);
  return (
    <div className="banner">
      <Image className="wall" src={post.banner} alt="" width={2240} height={880} unoptimized priority={priority} sizes="(max-width: 734px) 100vw, 1120px" />
      <Cut {...n} alt="" className={`banner-notch ${n.kind}`} sizes="(max-width: 734px) 60vw, 420px" />
    </div>
  );
}
