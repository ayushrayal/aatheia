import { useState } from 'react';

interface ComparisonSliderProps {
  id: string;
  isActive: boolean;
  beforeSrc: string;
  afterSrc: string;
}

function ComparisonSlider({ id, isActive, beforeSrc, afterSrc }: ComparisonSliderProps) {
  const [split, setSplit] = useState(50);

  return (
    <div className={`ba${isActive ? ' on' : ''}`} id={id}>
      <img alt="Style direction" src={afterSrc} />
      <img
        alt="Starting look"
        className="top"
        src={beforeSrc}
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      />
      <div className="bar" style={{ left: `${split}%` }} />
      <span className="lb" style={{ left: 'var(--pad)' }}>
        Before
      </span>
      <span className="lb" style={{ right: 'var(--pad)' }}>
        Style direction
      </span>
      <input
        aria-label="Drag to compare before and style direction"
        max={100}
        min={0}
        type="range"
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
      />
    </div>
  );
}

export function ApproachSection() {
  const [mode, setMode] = useState<'m' | 'w'>('m');

  return (
    <section className="tr dk" id="approach">
      <div className="w">
        <div className="trh">
          <div>
            <div className="eb">Same you. A clearer direction.</div>
            <h2 className="h h2 rv">
              See the
              <br />
              <em>difference.</em>
            </h2>
          </div>
          <div className="sw2" role="tablist" aria-label="Style transformation preview">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'm'}
              className={`tab-btn${mode === 'm' ? ' on' : ''}`}
              onClick={() => setMode('m')}
            >
              Him
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'w'}
              className={`tab-btn${mode === 'w' ? ' on' : ''}`}
              onClick={() => setMode('w')}
            >
              Her
            </button>
          </div>
        </div>
      </div>

      <ComparisonSlider
        id="ba-m"
        isActive={mode === 'm'}
        beforeSrc="/assets/images/i1.jpg"
        afterSrc="/assets/images/i2.jpg"
      />
      <ComparisonSlider
        id="ba-w"
        isActive={mode === 'w'}
        beforeSrc="/assets/images/i5.jpg"
        afterSrc="/assets/images/i4.jpg"
      />

      <div className="w n">
        <div className="cap">
          <div>
            <b>Cut</b>
            Shaped to your face and hair texture
          </div>
          <div>
            <b>Colour</b>
            Tones chosen around your colouring
          </div>
          <div>
            <b>Fit</b>
            Proportions that work together
          </div>
        </div>
        <p className="small" style={{ marginTop: 16 }}>
          Illustrative example, not a customer result.
        </p>
      </div>
    </section>
  );
}
