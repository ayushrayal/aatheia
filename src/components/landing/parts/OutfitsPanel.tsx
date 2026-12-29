import { useRef, useState } from 'react';
import { guidePage } from '../../../data/landing/assets';
import { OUTFITS } from '../../../data/landing/parts';
import type { Who } from '../../../data/landing/types';
import { gsap } from '../../../lib/motion';
import { Crop, slideIn, useSwapAnimation } from '../shared';
import { Panel, PartName } from './Panel';
import type { PanelProps } from './Panel';

export function OutfitsPanel({ index, who }: PanelProps & { who: Who }) {
  const { book, question, crop, outfits } = OUTFITS[who];
  const [selected, setSelected] = useState(0);
  const outfit = outfits[selected];
  const figureRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  useSwapAnimation(figureRef, selected, (el) =>
    gsap.from(el.children, { clipPath: 'inset(100% 0 0 0)', duration: 0.7, ease: 'power3.inOut' })
  );
  useSwapAnimation(detailRef, selected, slideIn({ y: 18 }));

  return (
    <Panel index={index} name="Outfits" className="p-out">
      <div className="in">
        <div>
          <PartName>Outfits</PartName>
          <h3 className="ask">{question}</h3>
          <div className="lst">
            {outfits.map((o, i) => (
              <button key={o.page} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {o.name}
                <small>{o.occasion}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="fig" ref={figureRef}>
          <Crop key={outfit.page} src={guidePage(book, outfit.page)} style={crop} alt={outfit.name} />
        </div>
        <div className="det" aria-live="polite" ref={detailRef}>
          <h3>{outfit.name}</h3>
          <div>
            <b>What to wear</b>
            {outfit.wear}
          </div>
          <div>
            <b>How it should fit</b>
            {outfit.fit}
          </div>
          <div>
            <b>Where it works</b>
            {outfit.where}
          </div>
        </div>
      </div>
    </Panel>
  );
}
