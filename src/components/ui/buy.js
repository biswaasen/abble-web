import Dialog from '@/components/ui/dialog';
import Plans from '@/components/ui/plans';

export default function Buy({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} label="buy-title">
      <h2 id="buy-title" className="sr">buy abble</h2>
      <Plans onPick={onClose} />
    </Dialog>
  );
}
