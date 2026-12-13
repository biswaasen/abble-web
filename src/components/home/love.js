import { TESTIMONIALS, photo } from '@/lib/testimonials';
import WinBar from '@/components/home/winbar';

export default function Love() {

  return (
    <section className="love" id="love">
      <div className="wrap">
        <h2 className="sh">what early users <em>tell us</em>.</h2>
        <ul className="says">
          {TESTIMONIALS.map((t) => (
            <li key={t.handle}>
              <WinBar />
              <a href={`https://x.com/${t.handle}`} target="_blank" rel="noopener noreferrer">
                <img src={photo(t)} alt="" width="40" height="40" loading="lazy" />
                <span><b>{t.name}</b><i>@{t.handle}</i></span>
              </a>
              <p>{t.quote}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
