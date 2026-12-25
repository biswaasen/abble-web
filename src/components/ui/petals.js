const KINDS = ['daisy', 'pink', 'orange', 'blue', 'yellow', 'red'];

export default function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {KINDS.map((kind) => <img key={kind} src={`/meadow/${kind}.webp`} alt="" width="240" height="240" />)}
    </div>
  );
}
