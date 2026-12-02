import { programConfig } from '../config/program';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <strong className="footer-partner">{programConfig.partnershipFull}</strong>
        <span className="footer-slogan">{programConfig.footerSlogan}</span>
      </div>
    </footer>
  );
}
