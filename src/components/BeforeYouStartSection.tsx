import { ArrowUpRight, Building2, LockKeyhole, RotateCcw } from 'lucide-react';
import { BEFORE_YOU_START_ITEMS } from '../data/pricing';
import type { PolicyKey } from '../types';

interface BeforeYouStartSectionProps {
  onOpenPolicy: (key: PolicyKey) => void;
}

/** Each note links to the policy that covers it. */
const META: Array<{ icon: typeof LockKeyhole; policy: PolicyKey; link: string }> = [
  { icon: LockKeyhole, policy: 'Privacy', link: 'Privacy policy' },
  { icon: RotateCcw, policy: 'Refunds', link: 'Refunds & revisions' },
  { icon: Building2, policy: 'Contact', link: 'View contact details' },
];

export function BeforeYouStartSection({ onOpenPolicy }: BeforeYouStartSectionProps) {
  return (
    <section className="bys">
      <div className="w">
        <div className="bys__head">
          <div className="eb">Before you start</div>
          <h2 className="h bys__title rv">
            Good to know, <em>before you begin.</em>
          </h2>
        </div>
        <div className="bys__grid">
          {BEFORE_YOU_START_ITEMS.map((item, i) => {
            const meta = META[i] ?? META[0];
            const Icon = meta.icon;
            return (
              <article key={item.title} className="bys__card">
                <span className="bys__icon" aria-hidden="true">
                  <Icon size={17} strokeWidth={1.5} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <button type="button" className="bys__link" onClick={() => onOpenPolicy(meta.policy)}>
                  {meta.link} <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
