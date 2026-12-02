import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { programConfig } from '../config/program';

interface ApplySectionProps {
  onOpenRegistrationModal: () => void;
}

export function ApplySection({ onOpenRegistrationModal }: ApplySectionProps) {
  return (
    <section id="apply" className="apply-band" aria-labelledby="apply-heading">
      <div className="wrap apply-layout">
        <div>
          <span className="mono-label apply-eyebrow">{programConfig.applyEyebrow}</span>
          <h2 id="apply-heading" className="apply-heading">
            {programConfig.applyHeading}
          </h2>
          <div className="apply-cta-row">
            {programConfig.isRegistrationUrlConfigured ? (
              <a
                id="apply-btn"
                className="btn btn-primary apply-btn-large"
                href={programConfig.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {programConfig.registerButtonLabel}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ) : (
              <button
                id="apply-btn"
                type="button"
                className="btn btn-primary apply-btn-large"
                onClick={onOpenRegistrationModal}
              >
                {programConfig.registerButtonLabel}
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="contact-card">
          <span className="mono-label contact-role">Contact Person</span>
          <h3 className="contact-name">{programConfig.contactPerson}</h3>
          <a
            className="contact-wa-link"
            href={programConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>WhatsApp: {programConfig.contactPhoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
