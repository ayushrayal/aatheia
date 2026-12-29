import { useRef, useState } from 'react';
import { guidePage } from '../../../data/landing/assets';
import { HAIRCUTS } from '../../../data/landing/parts';
import type { Who } from '../../../data/landing/types';
import { Crop, NoteColumns, slideIn, useSwapAnimation } from '../shared';
import { Panel, PartName } from './Panel';
import type { PanelProps } from './Panel';

export function HairPanel({ index, who }: PanelProps & { who: Who }) {
  const { book, crop, cuts } = HAIRCUTS[who];
  const [selected, setSelected] = useState(0);
  const cut = cuts[selected];
  const viewRef = useRef<HTMLDivElement>(null);
  useSwapAnimation(viewRef, selected, slideIn({ x: 40 }));

  return (
    <Panel index={index} name="Hair" className="p-hair">
      <div className="in">
        <div>
          <PartName>Hair</PartName>
          <h3 className="ask">Which haircut suits my face?</h3>
          <p>Three directions, each from the front, side and back, with the words to say in the chair.</p>
          <div className="pill">
            {cuts.map((c, i) => (
              <button key={c.page} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {c.name}
              </button>
            ))}
          </div>
        </div>
        <div className="vis" ref={viewRef}>
          <Crop
            key={cut.page}
            src={guidePage(book, cut.page)}
            style={crop}
            alt={`${cut.name} from the front, side and back`}
          />
          <NoteColumns notes={cut.notes} />
          <p className="src">Page {Number(cut.page)} of a sample guide</p>
        </div>
      </div>
    </Panel>
  );
}
