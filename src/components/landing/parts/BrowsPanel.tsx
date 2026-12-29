import { image } from '../../../data/landing/assets';
import { BROW_NOTES } from '../../../data/landing/parts';
import { useLanding } from '../LandingContext';
import { enlargeProps } from '../shared';
import { Panel, PartName } from './Panel';
import type { PanelProps } from './Panel';

const SRC = image('woman-10-0.jpeg');
const ALT = 'A page from a sample brow guide: brows seen close up, with notes on their shape';

/** Desktop shows a close-up of the page; phones show the whole page (parts.css, responsive.css). */
export function BrowsPanel({ index }: PanelProps) {
  const { enlarge } = useLanding();
  return (
    <Panel index={index} name="Brows" className="p-brow">
      <div className="eye">
        <span className="crop">
          <img loading="lazy" src={SRC} {...enlargeProps(() => enlarge(SRC, ALT))} alt={ALT} />
        </span>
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
