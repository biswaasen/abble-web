import Copy from '@/components/ui/copy';

export default function Command({ text, className, tag, label }) {
  return (
    <Copy text={text} className={className} label={label}>
      {tag && <b className="cmd-tag">{tag}</b>}
      <code>{text}</code>
    </Copy>
  );
}
