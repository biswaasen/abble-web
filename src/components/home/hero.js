import Join from '@/components/ui/join';
import Petals from '@/components/ui/petals';

export default function Hero() {
  return (
    <section className="hero" id="join">
      <Petals kinds={['orange', 'daisy', 'red', 'blue']} />
      <div className="hero-in">
        <img className="face" src="/mascot.png" alt="" width="88" height="88" />
        <p className="soon">launching soon, for mac</p>
        <h1>claude writes a lot. abble <em>just tells you.</em></h1>
        <p className="ss">like a friend who read the whole thing. what&rsquo;s done, what&rsquo;s missing, what to do next. in simple words, and out loud too.</p>
        <Join place="hero" />
      </div>
    </section>
  );
}
