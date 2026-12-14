export default function Steps({ items }) {
  return (
    <ol className="steps">
      {items.map(([k, t, d]) => (
        <li key={t}>
          <b>{k}</b>
          <h3>{t}</h3>
          <p>{d}</p>
        </li>
      ))}
    </ol>
  );
}
