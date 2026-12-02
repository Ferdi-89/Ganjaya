import { useState } from 'react';
import { Check } from 'lucide-react';
import { programConfig } from '../config/program';

export function RequirementsSection() {
  const [checkedIndices, setCheckedIndices] = useState<number[]>([]);

  const toggleRequirement = (index: number) => {
    setCheckedIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index],
    );
  };

  const total = programConfig.requirements.length;
  const count = checkedIndices.length;
  const progressPercent = Math.round((count / total) * 100);

  return (
    <section
      id="requirements"
      className="section section-alabaster section-divider"
      aria-labelledby="requirements-heading"
    >
      <div className="wrap requirements-layout">
        <div className="requirements-intro">
          <h2 id="requirements-heading" className="section-heading">
            {programConfig.requirementsHeading}
          </h2>
          <p className="requirements-sub">
            Review the selection criteria below and confirm your readiness before submitting your
            application.
          </p>

          <div className="readiness-meter" aria-live="polite">
            <div className="readiness-top">
              <span className="readiness-count">
                Readiness Check: {count} / {total}
              </span>
              {count > 0 && (
                <button
                  type="button"
                  className="readiness-reset"
                  onClick={() => setCheckedIndices([])}
                >
                  Reset
                </button>
              )}
            </div>
            <div className="readiness-track" aria-hidden="true">
              <div className="readiness-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            <p className="readiness-status">
              {count === total
                ? 'All 6 eligibility criteria confirmed. You are ready to apply.'
                : 'Select each criterion you meet to verify eligibility.'}
            </p>
          </div>
        </div>

        <ul className="requirements-list">
          {programConfig.requirements.map((requirement, index) => {
            const isChecked = checkedIndices.includes(index);
            return (
              <li key={requirement}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  className={`req-item-btn ${isChecked ? 'is-checked' : ''}`}
                  onClick={() => toggleRequirement(index)}
                >
                  <span className="req-checkbox" aria-hidden="true">
                    {isChecked && <Check size={16} strokeWidth={2.75} />}
                  </span>
                  <span className="req-text">{requirement}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
