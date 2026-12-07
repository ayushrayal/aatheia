import { FAQ_ITEMS } from '../data/faq';

export function FaqSection() {
  return (
    <section className="fq" id="faq">
      <div className="w">
        <div>
          <div className="eb">FAQ</div>
          <h2 className="h h2 rv">
            Everything
            <br />
            <em>you need to know.</em>
          </h2>
          <p style={{ marginTop: 28 }}>
            Questions about your guide, photos, delivery, revisions and policies.
          </p>
          <p className="small faq-topics">
            General · The analysis · Your guide · Privacy · Support
          </p>
        </div>

        <div>
          {FAQ_ITEMS.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
