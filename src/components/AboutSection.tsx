import { programConfig } from '../config/program';

export function AboutSection() {
  return (
    <section id="about" className="section section-porcelain" aria-labelledby="about-heading">
      <div className="wrap about-layout">
        <div className="about-left">
          <div className="about-rule" aria-hidden="true" />
          <h2 id="about-heading" className="section-heading">
            {programConfig.aboutHeading}
          </h2>
          <p className="about-partner-tag" translate="no">
            {programConfig.partnershipShort}
          </p>

          <div className="about-crests">
            <div className="about-crest-item">
              <span className="partner-crest-medallion">
                <img
                  src="/logos/pnp-logo.png"
                  alt="Politeknik Negeri Padang official crest"
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="about-crest-name" translate="no">
                Politeknik Negeri Padang
              </span>
            </div>
            <span className="about-crest-sep" aria-hidden="true">
              ×
            </span>
            <div className="about-crest-item">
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
              <span className="about-crest-name" translate="no">
                GANJAYA
              </span>
            </div>
          </div>
        </div>

        <div>
          <p className="about-copy">{programConfig.aboutDescription}</p>
          <div className="about-meta-strip">
            <div className="about-meta-pair">
              <span>HOME INSTITUTION</span>
              <strong translate="no">Politeknik Negeri Padang</strong>
            </div>
            <div className="about-meta-pair">
              <span>HOST PARTNER</span>
              <strong translate="no">GANJAYA · Cambodia</strong>
            </div>
            <div className="about-meta-pair">
              <span>ELIGIBILITY</span>
              <strong>Students from All Majors</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
