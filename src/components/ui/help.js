import { SITE } from '@/lib/site';

export default function Help() {
  return (
    <div className="help">
      <h3>having an issue?</h3>
      <p>email me and i&rsquo;ll help you sort it out.</p>
      <a className="gbtn sm" href={`mailto:${SITE.email}`}>email {SITE.email}</a>
    </div>
  );
}
