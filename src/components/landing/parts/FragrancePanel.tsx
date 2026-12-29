import { image } from '../../../data/landing/assets';
import { SCENTS } from '../../../data/landing/parts';
import type { Who } from '../../../data/landing/types';
import { Panel, PartName } from './Panel';
import type { PanelProps } from './Panel';

export function FragrancePanel({ index, who }: PanelProps & { who: Who }) {
  const { page, scents } = SCENTS[who];
  return (
    <Panel index={index} name="Fragrance" className="p-frag">
      <img
        className="bgp"
        loading="lazy"
        src={image('fragrance-editorial-v1.png')}
        alt="Two perfume bottles with citrus peel and cedarwood"
      />
      <div className="in">
        <div>
          <PartName>Fragrance</PartName>
          <h3 className="ask" style={{ maxWidth: '12em' }}>
            How do I smell good without the whole lift knowing?
          </h3>
          <p>Something to sample, an alternative, and how to test them before you buy.</p>
        </div>
        <div>
          <ul className="frs">
            {scents.map((s) => (
              <li key={s.label}>
                <small>{s.label}</small>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="src">Page {page} of a sample guide</p>
        </div>
      </div>
    </Panel>
  );
}
