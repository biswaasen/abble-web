import Copy from '@/components/ui/copy';

export default function Command({ text, className }) {
  return (
    <Copy text={text} className={className}>
      <code>{text}</code>
    </Copy>
  );
}
