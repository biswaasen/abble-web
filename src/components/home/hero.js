import Petals from '@/components/ui/petals';
import { Fn, Wave } from '@/components/ui/toys';

export default function Hero() {
  return (
    <section className="hero">
      <Petals kinds={['orange', 'daisy', 'red', 'blue']} />
      <div className="say">
        <h1>hold <Fn /> and <span className="stay">talk <Wave /></span> in <em>any app.</em> let go, it&rsquo;s typed.</h1>
        <p className="soon">abble is launching soon.</p>
      </div>
    </section>
  );
}
