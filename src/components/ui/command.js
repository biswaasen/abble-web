import Copy from '@/components/ui/copy';

export default function Command({ text }) {
  return (
    <div className="cmd">
      <code>{text}</code>
      <Copy text={text} />
    </div>
  );
}
