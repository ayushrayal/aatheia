import { VISUAL_DIRECTION_ITEMS } from '../data/visualDirection';

export function VisualDirectionSection() {
  return (
    <section className="visual-editorial" id="visual-direction">
      <div className="w">
        <div className="eb">A closer look</div>
        <h2 className="h h2 rv">
          The details that shape <em>your direction.</em>
        </h2>
        <p className="lead">
          From grooming and skincare to outfits, accessories and fragrance, your guide
          brings the pieces of your personal style together.
        </p>

        <div className="editorial-grid">
          {VISUAL_DIRECTION_ITEMS.map((item) => (
            <figure
              key={item.id}
              className={item.variant === 'tall' ? 'editorial-tall' : undefined}
            >
              <img src={item.src} alt={item.alt} />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
