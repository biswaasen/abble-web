import { TESTIMONIALS, photo } from '@/lib/testimonials';
import WinBar from '@/components/home/winbar';

export default function Love() {
  return (
    <section className="love" id="love">
      <div className="wrap">
        <h2 className="sh">what people <em>say</em>.</h2>
        <ul className="says">
          {TESTIMONIALS.map((t) => (
            <li key={t.handle}>
              <WinBar />
              <div className="who" aria-hidden="true">
                <img src={photo(t)} alt="" width="40" height="40" loading="lazy" />
                <span><b>{t.name}</b><i>@{t.handle}</i></span>
              </div>
              <p>{t.quote}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
