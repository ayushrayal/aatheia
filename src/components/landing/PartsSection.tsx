import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { Who } from '../../data/landing/types';
import { scrollPageTo } from '../../hooks/useSmoothScroll';
import { createRailEngine } from '../../lib/landing/railEngine';
import type { RailEngine } from '../../lib/landing/railEngine';
import { useLanding } from './LandingContext';
import { AccessoriesPanel } from './parts/AccessoriesPanel';
import { BeardPanel } from './parts/BeardPanel';
import { BrowsPanel } from './parts/BrowsPanel';
import { ColoursPanel } from './parts/ColoursPanel';
import { FragrancePanel } from './parts/FragrancePanel';
import { HairPanel } from './parts/HairPanel';
import { OutfitsPanel } from './parts/OutfitsPanel';
import { SkinPanel } from './parts/SkinPanel';

interface Part {
  name: string;
  panel: (index: number, who: Who) => ReactNode;
}

const HAIR: Part = { name: 'Hair', panel: (i, who) => <HairPanel key={who} index={i} who={who} /> };
const BROWS: Part = { name: 'Brows', panel: (i) => <BrowsPanel key="brows" index={i} /> };
const BEARD: Part = { name: 'Beard', panel: (i) => <BeardPanel key="beard" index={i} /> };
const REST: Part[] = [
  { name: 'Outfits', panel: (i, who) => <OutfitsPanel key={who} index={i} who={who} /> },
  { name: 'Colours', panel: (i, who) => <ColoursPanel key={who} index={i} who={who} /> },
  { name: 'Accessories', panel: (i, who) => <AccessoriesPanel key={who} index={i} who={who} /> },
  { name: 'Skin', panel: (i) => <SkinPanel key="skin" index={i} /> },
  { name: 'Fragrance', panel: (i, who) => <FragrancePanel key={who} index={i} who={who} /> },
];

/** Her guide has no beard part. */
const PARTS: Record<Who, Part[]> = {
  him: [HAIR, BROWS, BEARD, ...REST],
  her: [HAIR, BROWS, ...REST],
};

/** What's inside the guide: panels that pass sideways, or swipe cards on phones. */
export function PartsSection() {
  const { who, calm } = useLanding();
  const parts = PARTS[who];
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<RailEngine | null>(null);
  const [current, setCurrent] = useState(0);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;
    const engine = createRailEngine(sectionRef.current, { calm, scrollTo: scrollPageTo, onPanel: setCurrent });
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [calm]);

  useLayoutEffect(() => {
    engineRef.current?.resize();
  }, [who, calm]);

  // Keep the current tab in view where the row scrolls.
  useEffect(() => {
    const row = tabsRef.current;
    const tab = row?.children[current] as HTMLElement | undefined;
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({
      left: tab.offsetLeft - row.clientWidth / 2 + tab.offsetWidth / 2,
      behavior: calm ? 'auto' : 'smooth',
    });
  }, [current, calm]);

  return (
    <section className="parts" id="parts" aria-label="What’s inside the guide" ref={sectionRef}>
      <h2 className="mhead wrap">What’s inside, part by part</h2>
      <div className="pin">
        <div className="rail">
          <article className="pn p0">
            <div className="in">
              <h2>What’s inside, part by part</h2>
              <p className="lede" style={{ margin: 0 }}>
                You bring the question. Every answer here is taken from a sample guide or its reference images.
              </p>
            </div>
          </article>
          {parts.map((part, i) => (
            <PartSlot key={part.name}>{part.panel(i, who)}</PartSlot>
          ))}
        </div>
        <div className="dir" role="group" aria-label="Parts of the guide" ref={tabsRef}>
          {parts.map((part, i) => (
            <button
              key={part.name}
              type="button"
              aria-current={i === current}
              onClick={() => engineRef.current?.goTo(i)}
            >
              {part.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Lets each panel keep its own key (it restarts when the person changes). */
function PartSlot({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
