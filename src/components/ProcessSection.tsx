import { PROCESS_STEPS } from '../data/process';

export function ProcessSection() {
  return (
    <section id="process">
      <div className="w">
        <div className="eb">How it works</div>
        <h2 className="h h2 rv">
          Four simple steps.
          <br />
          <em>About ten minutes from you.</em>
        </h2>

        <div className="tl">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="st rv">
              <div className="n">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <span className="t">{step.duration}</span>
            </div>
          ))}
        </div>

        <div className="aft">
          <span>Not quite right? One free revision is included.</span>
          <span className="small">
            *The 48-hour period begins after successful payment and complete submission of
            your answers and photos.
          </span>
        </div>
      </div>
    </section>
  );
}
