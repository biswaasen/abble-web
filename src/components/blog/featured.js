import Link from 'next/link';
import Banner from '@/components/blog/banner';
import { niceDate, pathOf, topicOf } from '@/lib/content';

export default function Featured({ p }) {
  const date = p.updated || p.date;
  return (
    <Link href={pathOf(p)} className="featured">
      <Banner post={p} priority />
      <div className="featured-body">
        <div>
          <span className="tag">{topicOf(p)}</span>
          <h2>{p.title}</h2>
        </div>
        <div>
          <p>{p.description}</p>
          <small>
            <time dateTime={date}>{niceDate(date)}</time> · {p.readingMinutes} min read
            <b>read it ›</b>
          </small>
        </div>
      </div>
    </Link>
  );
}
