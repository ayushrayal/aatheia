import { PRICE } from '../../data/pricing';
import { StartButton } from './shared';

/** Phones: price and button at the bottom of the screen (shown by useWallAwareChrome). */
export function StickyBar() {
  return (
    <div className="bar">
      <span>
        <b>{PRICE.label}</b>
        <small>One payment</small>
      </span>
      <StartButton placement="sticky" />
    </div>
  );
}
