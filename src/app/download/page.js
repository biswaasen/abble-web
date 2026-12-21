import Install from '@/components/ui/install';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Download abble for Mac',
  description: 'Download abble for your Mac. One command installs it and opens it, or open the file and paste one line. macOS 26 or later on Apple silicon.',
  path: '/download',
});

export default function Download() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="narrow">
          <Install />
        </div>
      </section>
    </div>
  );
}
