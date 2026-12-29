import { image } from '../../../data/landing/assets';
import { Panel, PartName } from './Panel';
import type { PanelProps } from './Panel';

export function SkinPanel({ index }: PanelProps) {
  return (
    <Panel index={index} name="Skin" className="p-skin">
      <img
        className="bgp"
        loading="lazy"
        src={image('skin-cream-v3.webp')}
        alt="A woman putting moisturiser on her cheek"
      />
      <div className="in">
        <PartName>Skin</PartName>
        <h3 className="ask" style={{ maxWidth: '9em' }}>
          Do I really need eleven products?
        </h3>
        <p>
          What to use, when to use it, and how to make it part of your day. Simple skin-care basics, nothing medical.
        </p>
      </div>
    </Panel>
  );
}
