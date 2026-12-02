import { ArrowRight, ShieldCheck } from 'lucide-react';
import { programConfig } from '../config/program';
import { CambodiaHeroScene } from './CambodiaHeroScene';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-animate">
          <div className="hero-meta-row">
            <span className="hero-institution">{programConfig.institution}</span>
            <span className="hero-pill">
              <ShieldCheck size={14} aria-hidden="true" />
              {programConfig.badgeLabel}
            </span>
          </div>

          <h1 id="hero-title" className="hero-title">
            {programConfig.programTitle}
            <span className="hero-title-accent">{programConfig.programHighlight}</span>
          </h1>

          <p className="hero-tagline">{programConfig.tagline}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#apply">
              APPLY NOW
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="btn btn-outline-light" href="#overview">
              PROGRAM DETAILS
            </a>
          </div>

          <dl className="hero-facts">
            {programConfig.quickFacts.map((fact) => (
              <div key={fact.id} className="hero-fact-item">
                <dt className="hero-fact-label">{fact.label}</dt>
                <dd className="hero-fact-value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-animate">
          <CambodiaHeroScene />
        </div>
      </div>
    </section>
  );
}
