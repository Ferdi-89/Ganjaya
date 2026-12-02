import { programConfig } from '../config/program';

export function DatesSection() {
  return (
    <section
      id="dates"
      className="section section-alabaster"
      aria-labelledby="dates-heading"
    >
      <div className="wrap">
        <div className="dates-header">
          <h2 id="dates-heading" className="section-heading">
            {programConfig.datesHeading}
          </h2>
        </div>

        <div className="timeline">
          {programConfig.dates.map((milestone) => (
            <div key={milestone.id} className="timeline-item">
              <div className="timeline-top" aria-hidden="true">
                <span className="timeline-node">{milestone.step}</span>
                <span className="timeline-rule" />
              </div>
              <span className="mono-label timeline-label">{milestone.label}</span>
              <strong className="timeline-value">{milestone.value}</strong>
              <p className="timeline-note">{milestone.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
