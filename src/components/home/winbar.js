export default function WinBar({ tint }) {
  return (
    <div className="win-bar" style={tint ? { background: tint } : undefined} aria-hidden="true">
      <span className="dots"><i /><i /><i /></span>
    </div>
  );
}
