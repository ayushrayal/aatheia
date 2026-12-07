import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { ChevronsLeftRight } from 'lucide-react';

interface ComparisonSliderProps {
  id: string;
  isActive: boolean;
  beforeSrc: string;
  afterSrc: string;
  person: string;
}

/**
 * Before / style-direction comparison.
 * Mouse: press anywhere and drag. Touch: a horizontal swipe moves the divider,
 * a vertical swipe still scrolls the page. Keyboard: the (visually hidden)
 * range input keeps arrow-key control.
 */
function ComparisonSlider({ id, isActive, beforeSrc, afterSrc, person }: ComparisonSliderProps) {
  const [split, setSplit] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ engaged: boolean; x: number; y: number; id: number } | null>(null);

  const setFromX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setSplit(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const mouse = e.pointerType === 'mouse';
    drag.current = { engaged: mouse, x: e.clientX, y: e.clientY, id: e.pointerId };
    if (mouse) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setFromX(e.clientX);
    }
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.engaged) {
      const dx = Math.abs(e.clientX - d.x);
      const dy = Math.abs(e.clientY - d.y);
      if (dx > 6 && dx > dy) {
        d.engaged = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      } else if (dy > 10) {
        drag.current = null; // vertical intent: let the page scroll
        return;
      } else {
        return;
      }
    }
    setFromX(e.clientX);
  };

  const end = () => {
    drag.current = null;
  };

  return (
    <div
      className={`ba${isActive ? ' on' : ''}`}
      id={id}
      ref={ref}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <img alt={`Illustrative example: ${person}, style direction`} src={afterSrc} draggable={false} />
      <img
        alt={`Illustrative example: ${person}, starting look`}
        className="top"
        src={beforeSrc}
        draggable={false}
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      />
      <div className="bar" style={{ left: `${split}%` }}>
        <span className="ba-knob" aria-hidden="true">
          <ChevronsLeftRight size={18} />
        </span>
      </div>
      <span className="lb lb-l">Before</span>
      <span className="lb lb-r">Style direction</span>
      <input
        className="ba-range"
        aria-label={`Compare ${person}: before and style direction`}
        max={100}
        min={0}
        type="range"
        value={Math.round(split)}
        onChange={(e) => setSplit(Number(e.target.value))}
      />
    </div>
  );
}

interface ToggleProps {
  mode: 'm' | 'w';
  onChange: (mode: 'm' | 'w') => void;
  className: string;
}

/** Him / Her segmented toggle. */
function HimHerToggle({ mode, onChange, className }: ToggleProps) {
  return (
    <div className={`seg ${className}`} role="tablist" aria-label="Style transformation preview" data-active={mode}>
      <span className="seg__thumb" aria-hidden="true" />
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'm'}
        aria-controls="ba-m"
        onClick={() => onChange('m')}
      >
        Him
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'w'}
        aria-controls="ba-w"
        onClick={() => onChange('w')}
      >
        Her
      </button>
    </div>
  );
}

const FEATURES = [
  { name: 'Cut', text: 'Shaped to your face and hair texture.' },
  { name: 'Colour', text: 'Tones chosen around your colouring.' },
  { name: 'Fit', text: 'Proportions that work together.' },
];

export function ApproachSection() {
  const [mode, setMode] = useState<'m' | 'w'>('m');

  return (
    <section className="tr dk" id="approach">
      <div className="w">
        {/* One header: tagline, heading and the Him / Her toggle (top-right) */}
        <div className="tr-head">
          <div className="eb tr-eyebrow">Same you. A clearer direction.</div>
          <h2 className="h h2 rv tr-title">
            See the <em>difference.</em>
          </h2>
          <HimHerToggle mode={mode} onChange={setMode} className="tr-toggle" />
        </div>
      </div>

      <div className="ba-wrap">
        <ComparisonSlider
          id="ba-m"
          person="him"
          isActive={mode === 'm'}
          beforeSrc="/assets/difference/him-before.webp"
          afterSrc="/assets/difference/him-style-direction.webp"
        />
        <ComparisonSlider
          id="ba-w"
          person="her"
          isActive={mode === 'w'}
          beforeSrc="/assets/difference/her-before.webp"
          afterSrc="/assets/difference/her-style-direction.webp"
        />
      </div>

      <div className="w n">
        <ul className="feature-cards">
          {FEATURES.map((f) => (
            <li key={f.name} className="feature-card">
              <b>{f.name}</b>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
