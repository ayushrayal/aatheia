import { useState } from 'react';
import { GUIDE_CATEGORIES } from '../data/categories';
import type { GuideCategory } from '../types';

function CategoryVisual({ category }: { category: GuideCategory }) {
  switch (category.visualType) {
    case 'swatches':
      return (
        <div className="v">
          <div className="sws">
            {category.swatches?.map((hex) => (
              <i key={hex} style={{ background: hex }} />
            ))}
          </div>
        </div>
      );

    case 'brow':
      return (
        <div className="v v-brow">
          <img src={category.image} alt={category.imageAlt || category.name} />
        </div>
      );

    case 'gallery':
      return (
        <div className="v">
          <div className="v-gallery">
            {category.gallery?.map((item) => (
              <figure key={item.src}>
                <img src={item.src} alt={item.alt} />
                {item.caption && <figcaption>{item.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      );

    case 'accessory':
      return (
        <div className="v">
          <div className="v-accessory">
            {category.gallery?.map((item) => (
              <figure key={item.src}>
                <img src={item.src} alt={item.alt} />
              </figure>
            ))}
          </div>
        </div>
      );

    case 'fragrance':
      return (
        <div className="v">
          <div className="v-fragrance">
            <img src={category.image} alt={category.imageAlt || category.name} />
            <div className="scent-notes">
              <small>Inside your scent guide</small>
              <div className="scent-pills">
                {category.scentPills?.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
              <strong>
                Fresh. Understated.
                <br />
                Easy to wear.
              </strong>
              <p>{category.scentNotes}</p>
              <p>{category.scentSubtext}</p>
            </div>
          </div>
        </div>
      );

    case 'routine':
      return (
        <div className="v">
          <div className="tp">
            {category.routineRows?.map((row) => (
              <div key={row.label}>
                <b>{row.label}</b>
                <span>{row.value}</span>
              </div>
            ))}
            <small style={{ color: '#9fb0c4' }}>Example layout</small>
          </div>
        </div>
      );

    case 'image':
    default:
      return (
        <div className="v">
          <img
            src={category.image}
            alt={category.imageAlt || `${category.name} preview`}
            style={{ objectPosition: category.objectPosition || '50% 30%' }}
          />
        </div>
      );
  }
}

export function WhatsInsideSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = GUIDE_CATEGORIES[activeIndex];

  return (
    <section id="inside">
      <div className="w">
        <div className="eb">What’s inside</div>
        <h2 className="h h2 rv">
          One guide.
          <br />
          <em>Your complete look.</em>
        </h2>

        <div className="tabs" role="tablist" aria-label="Guide categories">
          {GUIDE_CATEGORIES.map((category, index) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              className={`tab-btn${index === activeIndex ? ' on' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <span>0{index + 1}</span>
              <b>{category.name}</b>
            </button>
          ))}
        </div>

        <div className="xs" role="tabpanel" key={current.id}>
          <CategoryVisual category={current} />
          <div className="ani">
            <h3>{current.name}</h3>
            <p>{current.description}</p>
            <div className="ex">
              <small>Example recommendation</small>
              {current.quote}
            </div>
            <div className="us">
              <b>How you’ll use it</b>
              {current.howToUse}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
