const SPOKES = Array.from({ length: 24 }, (_, i) => {
  const a = (i * Math.PI) / 12;
  return `M20 15L${(20 + 3.6 * Math.sin(a)).toFixed(2)} ${(15 - 3.6 * Math.cos(a)).toFixed(2)}`;
}).join('');

export default function Flag() {
  return (
    <svg className="flag" width="20" height="15" viewBox="0 0 40 30" aria-hidden="true">
      <clipPath id="flag-in"><rect width="40" height="30" rx="6" /></clipPath>
      <g clipPath="url(#flag-in)">
        <rect width="40" height="30" fill="#fff" />
        <rect width="40" height="10" fill="#f93" />
        <rect y="20" width="40" height="10" fill="#128807" />
        <path d={SPOKES} stroke="#008" strokeWidth="0.35" />
        <circle cx="20" cy="15" r="3.6" fill="none" stroke="#008" strokeWidth="0.8" />
        <circle cx="20" cy="15" r="0.8" fill="#008" />
      </g>
    </svg>
  );
}
