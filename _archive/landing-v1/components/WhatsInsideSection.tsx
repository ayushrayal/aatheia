import { useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { GUIDE_CATEGORIES } from '../data/categories';
import type { GuideCategory } from '../types';
import { StyleCarousel } from './StyleCarousel';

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

    case 'palette':
      return (
        <div className="v v-plain">
          <StyleCarousel
            label="Colour combinations"
            ratio="5 / 4"
            width="100%"
            className="sc--single"
            items={(category.palettes ?? []).map((palette) => {
              const max = Math.max(...palette.bands.map((b) => b.weight ?? 1));
              return {
                key: palette.caption,
                caption: palette.caption,
                content: (
                  <div className="palette" aria-hidden="true">
                    {palette.bands.map((band, i) => (
                      <i
                        key={`${band.color}-${i}`}
                        style={{
                          background: band.color,
                          width: `${(((band.weight ?? 1) / max) * 100).toFixed(1)}%`,
                        }}
                      />
                    ))}
                  </div>
                ),
              };
            })}
          />
        </div>
      );

    case 'carousel':
      return (
        <div className="v v-plain">
          <StyleCarousel
            label={`${category.name} examples`}
            slides={category.slides ?? []}
            ratio={category.carouselRatio}
            width={category.carouselWidth}
            className={category.carouselWidth === '100%' ? 'sc--single' : undefined}
          />
        </div>
      );

    case 'accessory':
      return (
        <div className="v">
          <div className="v-accessory">
            {category.gallery?.map((item) => (
              <figure key={item.src} className={item.fit === 'contain' ? 'is-product' : undefined}>
                <img src={item.src} alt={item.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      );

    case 'skin':
      return (
        <div className="v v-skin">
          <img
            src={category.image}
            alt={category.imageAlt || category.name}
            style={{ objectPosition: category.objectPosition || '50% 30%' }}
          />
          <div className="tp">
            {category.routineRows?.map((row) => (
              <div key={row.label}>
                <b>{row.label}</b>
                <span>{row.value}</span>
              </div>
            ))}
            <small>Example layout</small>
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
            <small>Example layout</small>
          </div>
        </div>
      );

    case 'image':
    default:
      return (
        <div className="v" style={category.aspect ? { aspectRatio: category.aspect } : undefined}>
          <img
            src={category.image}
            alt={category.imageAlt || `${category.name} preview`}
            style={{ objectPosition: category.objectPosition || '50% 30%' }}
          />
        </div>
      );
  }
}

/** Fragrance chapter: Everyday / Evening / Signature, with all content switching. */
function FragranceGuide({ category }: { category: GuideCategory }) {
  const states = category.fragranceStates ?? [];
  const [index, setIndex] = useState(0);
  const state = states[index];
  if (!state) return null;

  const rows = [
    { label: 'Why it fits', text: state.whyItFits },
    { label: 'When to wear it', text: state.whenToWear },
    { label: 'The impression', text: state.impression },
  ];

  return (
    <div className="fg">
      <small className="fg__eyebrow">Inside your scent guide</small>
      <div
        className="seg seg--light fg__tabs"
        role="tablist"
        aria-label="Scent directions"
        style={{ '--seg-n': states.length } as CSSProperties}
      >
        <span
          className="seg__thumb"
          aria-hidden="true"
          style={{ transform: `translateX(${index * 100}%)` }}
        />
        {states.map((s, i) => (
          <button
            key={s.id}
            id={`fg-tab-${s.id}`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls="fg-panel"
            onClick={() => setIndex(i)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="fg__panel" id="fg-panel" role="tabpanel" aria-labelledby={`fg-tab-${state.id}`} key={state.id}>
        <p className="fg__category">{state.category}</p>
        <h3 className="fg__heading">
          {state.heading[0]}
          <br />
          {state.heading[1]}
        </h3>
        <dl className="fg__rows">
          {rows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      {category.fragranceNote && <p className="fg__note">{category.fragranceNote}</p>}
    </div>
  );
}

export function WhatsInsideSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = GUIDE_CATEGORIES[activeIndex];

  const selectTab = (index: number, e: MouseEvent<HTMLButtonElement>) => {
    setActiveIndex(index);
    // Keep the active chapter visible in the scrollable tab row (mobile).
    const tab = e.currentTarget;
    const row = tab.parentElement;
    if (row && row.scrollWidth > row.clientWidth) {
      row.scrollTo({
        left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
        behavior: 'smooth',
      });
    }
  };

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
              onClick={(e) => selectTab(index, e)}
            >
              <b>{category.name}</b>
            </button>
          ))}
        </div>

        {current.visualType === 'fragrance' ? (
          <div className="xs xs--fragrance" role="tabpanel" key={current.id} aria-label={current.name}>
            <div className="v v-frag">
              <img src={current.image} alt={current.imageAlt || current.name} />
            </div>
            <div className="ani">
              <FragranceGuide category={current} />
            </div>
          </div>
        ) : (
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
        )}
      </div>
    </section>
  );
}
