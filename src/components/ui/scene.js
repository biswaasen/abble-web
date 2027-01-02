export default function Scene() {
  return (
    <picture className="scene" aria-hidden="true">
      <source media="(max-width: 760px)" srcSet="/meadow/fieldsmall.webp" />
      <img src="/meadow/field.webp" alt="" />
    </picture>
  );
}
