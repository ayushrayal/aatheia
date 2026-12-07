import { BEFORE_YOU_START_ITEMS } from '../data/pricing';
import type { PolicyKey } from '../types';

interface BeforeYouStartSectionProps {
  onOpenPolicy: (key: PolicyKey) => void;
}

export function BeforeYouStartSection({ onOpenPolicy }: BeforeYouStartSectionProps) {
  return (
    <section
      style={{
        paddingTop: 'clamp(70px, 9vw, 120px)',
        paddingBottom: 0,
      }}
    >
      <div className="w">
        <div className="eb">Before you start</div>
        <div className="bs">
          {BEFORE_YOU_START_ITEMS.map((item) => (
            <div key={item.title}>
              <b>{item.title}</b>
              {item.description}
              {item.hasContactAction && (
                <>
                  <br />
                  <button
                    type="button"
                    className="btn-link"
                    style={{ marginTop: 10 }}
                    onClick={() => onOpenPolicy('Contact')}
                  >
                    View contact details
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
