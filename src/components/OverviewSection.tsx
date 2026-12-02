import { useEffect, useRef, useState } from 'react';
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
  const [displayCount, setDisplayCount] = useState<number>(programConfig.quota);
  const quotaRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = quotaRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    let frameId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const target = programConfig.quota;
        const duration = 1200;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayCount(Math.round(target * eased));
          if (progress < 1) {
            frameId = requestAnimationFrame(step);
          }
        };

        frameId = requestAnimationFrame(step);
      },
      { threshold: 0.45 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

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
          <span className="mono-label">{programConfig.partnershipFull}</span>
        </div>

        <div className="overview-grid">
          <div className="quota-anchor">
            <span className="mono-label quota-top-label">{programConfig.quotaLabel}</span>
            <div className="quota-number-wrap">
              <span ref={quotaRef} className="quota-number" aria-label="69 participants">
                {displayCount}
              </span>
              <span className="quota-unit">{programConfig.quotaUnit}</span>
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
