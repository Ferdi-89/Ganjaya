import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { programConfig } from '../config/program';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const EXIT_DURATION_MS = 165;

export function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  const [isMounted, setIsMounted] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      const raf = requestAnimationFrame(() => {
        setIsVisible(true);
      });
      return () => cancelAnimationFrame(raf);
    }

    setIsVisible(false);
    const timer = window.setTimeout(() => {
      setIsMounted(false);
    }, EXIT_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true');

        if (focusables.length === 0) {
          event.preventDefault();
          panelRef.current.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !panelRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !panelRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      const opener = previousFocusRef.current;
      if (opener && typeof opener.focus === 'function') {
        opener.focus();
      }
    };
  }, [isOpen]);

  if (!isMounted) return null;

  return (
    <div
      className={`modal-backdrop ${isVisible ? 'is-visible' : ''}`}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="registration-modal-title"
        tabIndex={-1}
      >
        <div className="modal-header">
          <div>
            <h2 id="registration-modal-title" className="modal-title">
              Application &amp; Registration Guidance
            </h2>
            <p className="mono-label modal-partner-sub" translate="no">
              {programConfig.partnershipShort}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="modal-close"
            aria-label="Close registration modal"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-note">
            The online registration portal URL has not been published to this preview yet. Students
            applying for the January 2027 cohort (Deadline: December 2026) can contact{' '}
            <strong translate="no">{programConfig.contactPerson}</strong> directly via WhatsApp for
            the active Google Form link and submission instructions.
          </p>

          <div className="modal-checklist">
            <h3 className="modal-checklist-title">Eligibility Summary</h3>
            <ul>
              {programConfig.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="modal-config-hint">
            <strong>Program Administrators:</strong> Configure <code>VITE_REGISTRATION_URL</code>{' '}
            in <code>.env.local</code> / Vercel Environment Variables, or set{' '}
            <code>DEFAULT_REGISTRATION_URL</code> in <code>src/config/program.ts</code> so{' '}
            <strong>{programConfig.registerButtonLabel}</strong> links directly to the Google Form.
          </div>

          <div className="modal-actions">
            <a
              className="btn btn-primary"
              href={programConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp {programConfig.contactPerson} ({programConfig.contactPhoneDisplay})
            </a>
            <button
              type="button"
              className="btn btn-secondary-dark"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
