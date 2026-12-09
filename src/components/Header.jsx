import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/courseData';
import { BrandLogo } from './BrandLogo';
import { Icon } from './Icons';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#overview" aria-label="CADD Mantra AI Power Skills Home">
          <BrandLogo variant="light" />
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="site-nav__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#admission" className="btn btn--primary btn--sm header-cta">
            Enquire Now
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="mobile-drawer">
          <div className="container">
            <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="mobile-drawer__link"
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href="#admission"
              className="btn btn--primary mobile-drawer__cta"
              onClick={closeMenu}
            >
              Enquire Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
