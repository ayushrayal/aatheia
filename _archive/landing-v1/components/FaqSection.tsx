import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS, FAQ_TOPICS } from '../data/faq';
import type { FaqTopic } from '../types';

type Filter = 'All' | FaqTopic;

export function FaqSection() {
  const [filter, setFilter] = useState<Filter>('All');
  const [open, setOpen] = useState<string | null>(null);
  const baseId = useId();

  const items = filter === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((i) => i.topic === filter);

  return (
    <section className="faq" id="faq">
      <div className="w faq__grid">
        <div className="faq__intro">
          <div className="eb">FAQ</div>
          <h2 className="h h2 rv">
            Everything
            <br />
            <em>you need to know.</em>
          </h2>
          <p className="faq__lede">
            Questions about your guide, photos, delivery, revisions and policies.
          </p>
          <div className="faq__filters" role="group" aria-label="Filter questions by topic">
            {(['All', ...FAQ_TOPICS] as Filter[]).map((t) => (
              <button
                key={t}
                type="button"
                className={`faq__chip${filter === t ? ' is-on' : ''}`}
                aria-pressed={filter === t}
                onClick={() => {
                  setFilter(t);
                  setOpen(null);
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="faq__list">
          {items.map((item, i) => {
            const isOpen = open === item.question;
            const id = `${baseId}-${i}`;
            return (
              <div key={item.question} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    id={`${id}-q`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a`}
                    onClick={() => setOpen(isOpen ? null : item.question)}
                  >
                    <span>{item.question}</span>
                    <Plus className="faq__icon" size={18} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq__a" id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} inert={!isOpen}>
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
