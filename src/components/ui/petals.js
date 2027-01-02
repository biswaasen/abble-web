export default function Petals({ kinds }) {
  return (
    <div className="petals" aria-hidden="true">
      {kinds.map((kind) => <img key={kind} src={`/meadow/${kind}.webp`} alt="" width="240" height="240" />)}
    </div>
  );
}
