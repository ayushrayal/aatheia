import { ArrowRight } from 'lucide-react';
import { HERO_META_POINTS } from '../data/navigation';

interface HeroProps {
  onOpenQuiz: () => void;
}

export function Hero({ onOpenQuiz }: HeroProps) {
  return (
    <section className="hero">
      <div className="w">
        <div>
          <div className="eb">Personal style guide · For him &amp; her</div>
          <h1 className="h h1">
            Your style.
            <br />
            Your features.
            <br />
            <em>Your direction.</em>
          </h1>
          <p className="lead">
            A personalised style guide built around your face, proportions and everyday
            life. Hair, grooming, outfits, colours, accessories, skin and fragrance,
            together in one beautifully designed PDF.
          </p>
          <div className="acts">
            <button type="button" className="btn" onClick={onOpenQuiz}>
              Start your style quiz <ArrowRight size={16} aria-hidden="true" />
            </button>
            <a className="ln" href="#inside">
              Explore the guide
            </a>
          </div>
          <div className="mp">
            {HERO_META_POINTS.map((point) => (
              <span key={point}>{point}</span>
            ))}
          </div>
        </div>

        <div className="cl">
          <img
            alt="Man in a blue knit vest and white shirt"
            className="m"
            src="/assets/images/i2.jpg"
          />
          <img
            alt="Woman with a textured cut and leather jacket"
            className="s"
            src="/assets/images/i4.jpg"
          />
          <span className="tg" style={{ left: '50%', top: '5%' }}>
            Hair
          </span>
          <span className="tg" style={{ left: '30%', top: '17%' }}>
            Eyewear
          </span>
          <span className="tg" style={{ left: '52%', top: '62%' }}>
            Colour
          </span>
        </div>
      </div>
    </section>
  );
}
