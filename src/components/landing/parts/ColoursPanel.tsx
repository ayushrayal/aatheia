import { useRef, useState } from 'react';
import { guidePage } from '../../../data/landing/assets';
import { COLOURS } from '../../../data/landing/parts';
import type { StyleVars, Who } from '../../../data/landing/types';
import { gsap } from '../../../lib/motion';
import { Crop, slideIn, useSwapAnimation } from '../shared';
import { Panel, PartName } from './Panel';
import type { PanelProps } from './Panel';

export function ColoursPanel({ index, who }: PanelProps & { who: Who }) {
  const { book, crop, pairs } = COLOURS[who];
  const [selected, setSelected] = useState(0);
  const pair = pairs[selected];
  const photoRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  useSwapAnimation(photoRef, selected, (el) =>
    gsap.from(el.children, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'power3.inOut' })
  );
  useSwapAnimation(noteRef, selected, slideIn({ y: 14 }));

  return (
    <Panel
      index={index}
      name="Colours"
      className="p-col"
      style={{ '--c1': pair.main, '--c2': pair.second } as StyleVars}
    >
      <div className="two" />
      <div className="tor" ref={photoRef}>
        <Crop key={pair.page} src={guidePage(book, pair.page)} style={crop} alt={pair.name} />
      </div>
      <div className="in">
        <div>
          <PartName>Colours</PartName>
          <h3 className="ask">Which colours make me look better?</h3>
          <p>What to wear near your face, and what to put next to it.</p>
        </div>
        <div>
          <div className="pill">
            {pairs.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={i === selected}
                style={{ '--a': p.main, '--b': p.second } as StyleVars}
                onClick={() => setSelected(i)}
              >
                {p.name}
              </button>
            ))}
          </div>
          <div className="nt" aria-live="polite" ref={noteRef}>
            <p>{pair.text}</p>
          </div>
        </div>
      </div>
    </Panel>
  );
}
