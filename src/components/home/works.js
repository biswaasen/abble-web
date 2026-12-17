import { AGENTS } from '@/lib/agents';

export default function Works() {
  return (
    <section className="works" aria-label="Works with">
      <p>works with</p>
      <ul>
        {AGENTS.map((a) => (
          <li key={a.name}>
            {a.logo && <img src={a.logo} alt="" width="24" height="24" />}
            {a.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
