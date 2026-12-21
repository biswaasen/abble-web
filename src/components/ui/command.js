import Copy from '@/components/ui/copy';

export default function Command({ text, className, tag }) {
  return (
    <Copy text={text} className={className}>
      {tag && <b className="cmd-tag">{tag}</b>}
      <code>{text}</code>
    </Copy>
  );
}
