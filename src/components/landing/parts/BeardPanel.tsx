import { useState } from 'react';
import { image } from '../../../data/landing/assets';
import type { StyleVars } from '../../../data/landing/types';
import { Panel, PartName } from './Panel';
import type { PanelProps } from './Panel';

/** Drag across his face to compare clean-shaven with an outlined beard. */
export function BeardPanel({ index }: PanelProps) {
  const [split, setSplit] = useState(52);
  return (
    <Panel index={index} name="Beard" className="p-beard">
      <div className="cmp" style={{ '--v': `${split}%` } as StyleVars}>
        <img loading="lazy" src={image('stages/male-01-hair.webp')} alt="Clean-shaven" />
        <img
          className="top"
          loading="lazy"
          src={image('stages/male-02-beard.webp')}
          alt="With a short, outlined beard"
        />
        <i />
        <span>Clean</span>
        <span>Outlined</span>
        <input
          type="range"
          min={4}
          max={96}
          value={split}
          aria-label="Compare clean-shaven with an outlined beard"
          onChange={(e) => setSplit(Number(e.target.value))}
        />
      </div>
      <div className="in">
        <PartName>Beard</PartName>
        <h3 className="ask">Beard, stubble or clean?</h3>
        <p>See the edge before anyone picks up a trimmer. Drag across his face.</p>
      </div>
    </Panel>
  );
}
