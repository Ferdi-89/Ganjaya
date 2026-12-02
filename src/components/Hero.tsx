import { ArrowRight, ShieldCheck } from 'lucide-react';
import { programConfig } from '../config/program';
import { CambodiaHeroScene } from './CambodiaHeroScene';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div>
          <h1 id="hero-title" className="hero-title hero-lead">
            {programConfig.programTitle}
            <span className="hero-title-accent" translate="no">
              {programConfig.programHighlight}
            </span>
          </h1>

          <p className="hero-tagline hero-support-1">{programConfig.tagline}</p>

          <div className="hero-affiliation hero-support-1">
            <span className="hero-institution" translate="no">
              {programConfig.institution}
            </span>
            <span className="hero-funding-tag">
              <ShieldCheck size={14} aria-hidden="true" />
              {programConfig.badgeLabel}
            </span>
          </div>

          <div className="hero-actions hero-support-2">
            <a className="btn btn-primary" href="#apply">
              APPLY NOW
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="btn btn-outline-light" href="#overview">
              PROGRAM DETAILS
            </a>
          </div>

          <dl className="hero-facts hero-support-2">
            {programConfig.quickFacts.map((fact) => (
              <div key={fact.id} className="hero-fact-item">
                <dt className="hero-fact-label">{fact.label}</dt>
                <dd className="hero-fact-value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual-enter">
          <CambodiaHeroScene />
        </div>
      </div>
    </section>
  );
}
