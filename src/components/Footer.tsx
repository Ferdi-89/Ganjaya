import { programConfig } from '../config/program';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <span className="footer-crests" aria-hidden="true">
            <span className="footer-crest-badge">
              <img
                src="/logos/pnp-logo.png"
                alt=""
                width={24}
                height={24}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="footer-crest-badge">
              <img
                src="/logos/ganjaya-logo.png"
                alt=""
                width={24}
                height={24}
                loading="lazy"
                decoding="async"
              />
            </span>
          </span>
          <strong className="footer-partner" translate="no">
            {programConfig.partnershipFull}
          </strong>
        </div>
        <span className="footer-slogan">{programConfig.footerSlogan}</span>
      </div>
    </footer>
  );
}
