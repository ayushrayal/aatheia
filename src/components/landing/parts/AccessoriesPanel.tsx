import { guidePage } from '../../../data/landing/assets';
import { ACCESSORIES } from '../../../data/landing/parts';
import type { Who } from '../../../data/landing/types';
import { Crop, NoteColumns } from '../shared';
import { Panel, PartName } from './Panel';
import type { PanelProps } from './Panel';

export function AccessoriesPanel({ index, who }: PanelProps & { who: Who }) {
  const { book, page, question, intro, crop, notes } = ACCESSORIES[who];
  return (
    <Panel index={index} name="Accessories" className="p-acc">
      <div className="in">
        <div>
          <PartName>Accessories</PartName>
          <h3 className="ask">{question}</h3>
          <p>{intro}</p>
        </div>
        <div className="vis">
          <Crop src={guidePage(book, page)} style={crop} alt="Accessories from a sample guide" />
          <NoteColumns notes={notes} />
        </div>
      </div>
    </Panel>
  );
}
