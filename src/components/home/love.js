import { TESTIMONIALS, photo } from '@/lib/testimonials';
import WinBar from '@/components/home/winbar';

export default function Love() {
  const said = TESTIMONIALS.filter((t) => t.quote);
  const rest = TESTIMONIALS.filter((t) => !t.quote);
  const link = (t) => t.url || `https://x.com/${t.handle}`;
  return (
    <section className="love" id="love">
      <div className="wrap">
        <h2 className="sh">what early users <em>tell us</em>.</h2>
        {said.length > 0 && (
          <>
            <ul className="says">
              {said.map((t) => (
                <li key={t.handle}>
                  <WinBar />
                  <a href={link(t)} target="_blank" rel="noopener noreferrer">
                    <img src={photo(t)} alt="" width="40" height="40" loading="lazy" />
                    <span><b>{t.name}</b><i>@{t.handle}</i></span>
                  </a>
                  <p>{t.quote}</p>
                </li>
              ))}
            </ul>
          </>
        )}
        {rest.length > 0 && (
          <>
            <p className="people-h">some of our early users</p>
            <ul className="people">
              {rest.map((t) => (
                <li key={t.handle}>
                  <a href={link(t)} target="_blank" rel="noopener noreferrer">
                    <img src={photo(t)} alt="" width="64" height="64" loading="lazy" />
                    <b>{t.name}</b>
                    <i>@{t.handle}</i>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
