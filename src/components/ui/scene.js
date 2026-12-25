const SMALL = { film: 'filmsmall', mac: 'tall', field: 'fieldsmall' };

export default function Scene({ name, eager }) {
  return (
    <picture className="scene" aria-hidden="true">
      <source media="(max-width: 760px)" srcSet={`/meadow/${SMALL[name]}.webp`} />
      <img src={`/meadow/${name}.webp`} alt="" loading={eager ? undefined : 'lazy'} />
    </picture>
  );
}
