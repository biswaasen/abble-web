import Install from '@/components/ui/install';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Install abble on your Mac',
  description: 'Install abble in three steps: open Terminal, paste one line, press return. It skips the warning your Mac shows for new apps. macOS 26 or later on Apple silicon.',
  path: '/download',
});

export default function Download() {
  return (
    <div className="page">
      <section className="page-hero">
        <Install />
      </section>
    </div>
  );
}
