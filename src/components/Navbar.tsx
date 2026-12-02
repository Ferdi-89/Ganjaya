import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { programConfig } from '../config/program';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 820) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand-link" href="#top" onClick={closeMenu}>
          <span className="brand-crests">
            <span className="brand-crest-badge">
              <img
                src="/logos/pnp-logo.png"
                alt="Politeknik Negeri Padang official logo"
                width={32}
                height={32}
                decoding="async"
              />
            </span>
            <span className="brand-crest-badge">
              <img
                src="/logos/ganjaya-logo.png"
                alt="GANJAYA official logo"
                width={32}
                height={32}
                decoding="async"
              />
            </span>
          </span>
          <span className="brand-text">
            <span className="brand-uni" translate="no">
              {programConfig.institution}
            </span>
            <span className="brand-sub" translate="no">
              CAMBODIA 2027
            </span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Main navigation">
          <ul className="nav-list">
            {programConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a className="nav-link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary btn-sm" href="#apply">
            APPLY NOW
          </a>
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-drawer-inner wrap" aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            {programConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  className="mobile-nav-link"
                  href={link.href}
                  tabIndex={menuOpen ? undefined : -1}
                  onClick={closeMenu}
                >
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                className="btn btn-primary mobile-nav-cta"
                href="#apply"
                tabIndex={menuOpen ? undefined : -1}
                onClick={closeMenu}
              >
                APPLY NOW
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
