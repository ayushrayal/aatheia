import {
  APPROACH_PILLARS,
  PERSONALISATION_INPUTS,
  PERSONALISATION_OUTPUTS,
} from '../data/process';

export function PersonalisationSection() {
  return (
    <section className="bt">
      <div className="w">
        <div className="eb">Personalisation</div>
        <h2 className="h h2 rv">
          Not generic advice.
          <br />
          <em>A direction shaped around you.</em>
        </h2>

        <div className="pm">
          <ul>
            {PERSONALISATION_INPUTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="c">becomes</div>
          <ul className="r">
            {PERSONALISATION_OUTPUTS.map((item) => (
              <li key={item.num}>
                <span>{item.num}</span>
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="eb" style={{ marginTop: 90 }}>
          Expertise &amp; approach
        </div>
        <p className="lead">
          Aatheia uses your quiz answers and submitted photos to shape a practical style
          direction. The guide explains what is recommended, why it may suit your
          preferences, and how to put it into practice. Publish team credentials and any
          human-review claims only when verified.
        </p>

        <div className="tm">
          {APPROACH_PILLARS.map((pillar) => (
            <div key={pillar.title}>
              <b>{pillar.title}</b>
              {pillar.description}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
