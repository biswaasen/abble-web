import Image from 'next/image';
import Link from 'next/link';
import { pathOf, topicOf } from '@/lib/content';

export default function PostCard({ p }) {
  return (
    <Link href={pathOf(p)} className="post-card">
      <div className="post-cover">
        <Image src={p.cover} alt="" width={720} height={450} unoptimized loading="lazy" />
        <span>{topicOf(p)}</span>
      </div>
      <div className="body">
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <small>{p.readingMinutes} min read</small>
      </div>
    </Link>
  );
}
