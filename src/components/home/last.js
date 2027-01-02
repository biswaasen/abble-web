import Join from '@/components/ui/join';
import Scene from '@/components/ui/scene';

export default function Last() {
  return (
    <section className="last air">
      <div className="last-in">
        <h2 className="sh"><span lang="hi-Latn">itna kaun padhega?</span> <em>abble.</em></h2>
        <p className="ss">that&rsquo;s hinglish for &ldquo;who&rsquo;s going to read all this?&rdquo;</p>
        <Join place="last" />
      </div>
      <Scene />
    </section>
  );
}
