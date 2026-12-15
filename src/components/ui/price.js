export default function Price({ was, now, className = 'price' }) {
  return (
    <span className={className}>
      {was && <s><span className="sr">was </span>{was}</s>}
      <b>{now}</b>
    </span>
  );
}
