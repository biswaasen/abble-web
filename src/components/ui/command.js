import Copy from '@/components/ui/copy';

export default function Command({ text }) {
  return (
    <Copy text={text}>
      <code>{text}</code>
    </Copy>
  );
}
