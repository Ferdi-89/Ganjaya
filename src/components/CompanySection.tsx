import { programConfig } from '../config/program';

export function CompanySection() {
  return (
    <section
      id="company"
      className="section section-porcelain section-divider"
      aria-labelledby="company-heading"
    >
      <div className="wrap company-layout">
        <div className="company-profile-col">
          <div className="company-brand-row">
            <span className="partner-crest-medallion">
              <img
                src="/logos/ganjaya-logo.png"
                alt="GANJAYA official logo"
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
              />
            </span>
            <div>
              <h2 id="company-heading" className="section-heading">
                {programConfig.companyHeading}
              </h2>
              <p className="company-tagline">{programConfig.companyTagline}</p>
            </div>
          </div>

          <div className="company-prose">
            {programConfig.companyBackground.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="company-facts">
            {programConfig.companyFacts.map((fact) => (
              <div key={fact.label} className="company-fact-pair">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="company-history-col">
          <h3 className="company-history-heading">{programConfig.companyHistoryHeading}</h3>
          <ol className="company-timeline">
            {programConfig.companyHistory.map((item) => (
              <li key={item.year} className="company-milestone">
                <time className="company-year" dateTime={item.year}>
                  {item.year}
                </time>
                <div className="company-milestone-body">
                  <h4 className="company-milestone-title">{item.title}</h4>
                  <p className="company-milestone-summary">{item.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
