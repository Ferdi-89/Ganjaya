import { programConfig } from '../config/program';

export function DatesSection() {
  return (
    <section
      id="dates"
      className="section section-porcelain"
      aria-labelledby="dates-heading"
    >
      <div className="wrap">
        <div className="dates-header">
          <h2 id="dates-heading" className="section-heading">
            {programConfig.datesHeading}
          </h2>
        </div>

        <ol className="timeline">
          {programConfig.dates.map((milestone) => (
            <li key={milestone.id} className="timeline-item">
              <span className="mono-label timeline-label">{milestone.label}</span>
              <strong className="timeline-value">{milestone.value}</strong>
              <p className="timeline-note">{milestone.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
