const SMALL = { film: 'filmsmall', mac: 'tall', field: 'fieldsmall' };

export default function Scene({ name, small = SMALL[name], eager }) {
  return (
    <picture className="scene" aria-hidden="true">
      <source media="(max-width: 760px)" srcSet={`/meadow/${small}.webp`} />
      <img src={`/meadow/${name}.webp`} alt="" loading={eager ? undefined : 'lazy'} />
    </picture>
  );
}
