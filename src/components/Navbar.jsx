import { useState, useEffect } from 'react';
import './Navbar.css';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Markets', href: '#markets' },
  { label: 'Service Areas', href: '#service-areas' },
  { label: 'Careers', href: '#careers' },
  { label: 'News', href: '#news' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href) => {
    setActiveLink(href);
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="navbar">
      <div className="navbar__inner">
        {/* Logo */}
        <a className="navbar__logo" href="#" onClick={() => handleLinkClick('#')}>
          <span className="navbar__logo-text">Goyal</span>
          <span className="navbar__logo-accent"> Group</span>
        </a>

        {/* Desktop Nav */}
        <nav className="navbar__links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className={`navbar__link ${activeLink === link.href ? 'navbar__link--active' : ''}`}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="navbar__actions">
          <a className="navbar__phone" href="tel:1-888-793-3746">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>call</span>
            1-888-793-3746
          </a>
          <button
            className="btn btn-primary btn-pill"
            id="nav-quote-btn"
            onClick={() => handleLinkClick('#contact')}
          >
            Request a Quote
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
          </button>
          {/* Mobile hamburger */}
          <button
            className="navbar__hamburger"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`} />
            <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`} />
            <span className={`hamburger-line ${mobileOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            className="navbar__mobile-link"
            href={link.href}
            onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
          >
            {link.label}
            <span className="material-symbols-outlined">chevron_right</span>
          </a>
        ))}
        <button
          className="btn btn-primary"
          style={{ margin: '16px', width: 'calc(100% - 32px)' }}
          onClick={() => handleLinkClick('#contact')}
        >
          Request a Quote
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </header>
  );
}
