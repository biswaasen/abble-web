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
        <h1>abble pings you when your <Flip /> <em>agent</em> <br />needs you, types what you say, <br />records your meetings.</h1>
        <p>hold fn, say “allow”, and keep working.</p>
        <div className="hero-go">
          <a className="gbtn white" href="/#install"><AppleMark size={20} />install free</a>
          <a className="gbtn" href="/buy">buy · {price}</a>
        </div>
        <p className="trial">7 days free, no account</p>
      </div>
      <div className="monitor">
        <Film />
        <Scene name="film" eager />
      </div>
    </section>
  );
}
