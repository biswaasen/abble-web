import { SITE } from '@/lib/site';

export default function Gift() {
  return (
    <aside className="gift" id="free">
      <p><i aria-hidden="true">🎁</i>get abble free.</p>
      <div>
        <a className="act white" href={SITE.post} target="_blank" rel="noopener">post on
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="x"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
        </a>
        <a className="act" href={SITE.claim}>send your post and get it free</a>
      </div>
    </aside>
  );
}
