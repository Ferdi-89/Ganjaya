import { Building2, Calendar, Clock, MapPin, Users } from 'lucide-react';
import { programConfig, type OverviewItem } from '../config/program';

function OverviewIcon({ icon }: { icon: OverviewItem['icon'] }) {
  switch (icon) {
    case 'building':
      return <Building2 size={18} aria-hidden="true" />;
    case 'pin':
      return <MapPin size={18} aria-hidden="true" />;
    case 'users':
      return <Users size={18} aria-hidden="true" />;
    case 'clock':
      return <Clock size={18} aria-hidden="true" />;
    case 'calendar':
      return <Calendar size={18} aria-hidden="true" />;
  }
}

export function OverviewSection() {
  return (
    <section
      id="overview"
      className="section section-paper section-divider"
      aria-labelledby="overview-heading"
    >
      <div className="wrap">
        <div className="overview-header">
          <h2 id="overview-heading" className="section-heading">
            {programConfig.overviewHeading}
          </h2>
          <span className="mono-label" translate="no">
            {programConfig.partnershipFull}
          </span>
        </div>

        <div className="overview-grid">
          <div className="quota-anchor">
            <span className="mono-label quota-top-label">{programConfig.quotaLabel}</span>
            <div className="quota-number-wrap">
              <span className="quota-number" aria-label={`${programConfig.quota} participants`}>
                {programConfig.quota}
              </span>
              <span className="quota-unit" aria-hidden="true">
                {programConfig.quotaUnit}
              </span>
            </div>
            <p className="quota-footnote">
              Open across all academic majors at Politeknik Negeri Padang for the January 2027 cohort.
            </p>
          </div>

          <div className="overview-ledger">
            {programConfig.overviewItems.map((item) => (
              <div key={item.id} className="ledger-row">
                <span className="ledger-icon">
                  <OverviewIcon icon={item.icon} />
                </span>
                <span className="ledger-label">{item.label}</span>
                <strong className="ledger-value">{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
