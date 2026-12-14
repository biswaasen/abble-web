import { SITE } from '@/lib/site';

export default function Hunt() {
  return (
    <a className="hunt" href={SITE.hunt} target="_blank" rel="noopener noreferrer">
      <svg width="22" height="22" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="20" fill="#ff6154" />
        <path d="M22.7 20H17v-6h5.7a3 3 0 0 1 0 6Zm0-10H13v20h4v-6h5.7a7 7 0 0 0 0-14Z" fill="#fff" />
      </svg>
      launching on Product Hunt, Dec 22 ›
    </a>
  );
}
