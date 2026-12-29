import { image } from '../../../data/landing/assets';
import { BROW_CROP, BROW_NOTES } from '../../../data/landing/parts';
import { Crop } from '../shared';
import { Panel, PartName } from './Panel';
import type { PanelProps } from './Panel';

export function BrowsPanel({ index }: PanelProps) {
  return (
    <Panel index={index} name="Brows" className="p-brow">
      <div className="eye">
        <Crop src={image('woman-10-0.jpeg')} style={BROW_CROP} alt="Brows seen close up, from a sample brow guide" />
      </div>
      <div className="in">
        <div>
          <PartName>Brows</PartName>
          <h3 className="ask">How much should I tidy?</h3>
        </div>
        <div className="bn">
          <dl>
            {BROW_NOTES.map((n) => (
              <div key={n.title}>
                <dt>{n.title}</dt>
                <dd>{n.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Panel>
  );
}
