import Film from '@/components/home/film';
import Flip from '@/components/home/flip';
import AppleMark from '@/components/ui/applemark';
import Offer from '@/components/ui/offer';
import Petals from '@/components/ui/petals';
import Scene from '@/components/ui/scene';

export default function Hero({ price }) {
  return (
    <section className="hero air">
      <Offer price={price} />
      <div className="hero-text">
        <Petals />
        <h1>abble pings you when <br />your <Flip /> <em>agent</em> needs you.</h1>
        <p>hold fn, say “allow”, and keep working.</p>
        <div className="hero-go">
          <a className="gbtn white" href="/buy">buy · {price}</a>
          <a className="gbtn" href="/#install"><AppleMark size={20} />install</a>
        </div>
        <p className="once">pay once, 7 day money back</p>
      </div>
      <div className="monitor">
        <Film />
        <Scene name="film" eager />
      </div>
    </section>
  );
}
