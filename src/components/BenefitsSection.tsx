import { BedDouble, Globe, HeartPulse, Plane, Shirt, Utensils } from 'lucide-react';
import { programConfig, type BenefitItem } from '../config/program';

function BenefitIcon({ icon }: { icon: BenefitItem['icon'] }) {
  switch (icon) {
    case 'plane':
      return <Plane size={20} aria-hidden="true" />;
    case 'bed':
      return <BedDouble size={20} aria-hidden="true" />;
    case 'utensils':
      return <Utensils size={20} aria-hidden="true" />;
    case 'shirt':
      return <Shirt size={20} aria-hidden="true" />;
    case 'heartPulse':
      return <HeartPulse size={20} aria-hidden="true" />;
    case 'globe':
      return <Globe size={20} aria-hidden="true" />;
  }
}

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="section section-dark"
      aria-labelledby="benefits-heading"
    >
      <div className="wrap">
        <div className="benefits-header">
          <h2 id="benefits-heading" className="section-heading">
            {programConfig.benefitsHeading}
          </h2>
          <p className="benefits-subtitle">{programConfig.benefitsSubtitle}</p>
        </div>

        <div className="benefits-grid">
          {programConfig.benefits.map((benefit) => (
            <div key={benefit.id} className="benefit-row">
              <span className="benefit-num" aria-hidden="true">
                {benefit.number}
              </span>
              <span className="benefit-icon">
                <BenefitIcon icon={benefit.icon} />
              </span>
              <div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-detail">{benefit.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
