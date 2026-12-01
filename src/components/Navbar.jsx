import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(navLinks.map((link) => link.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label="Pavan Ketineni Home">
          <span className="navbar__logo" aria-hidden="true">
            {personalInfo.initials}
          </span>
          <span>{personalInfo.name}</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`navbar__link ${activeId === link.id ? 'is-active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a
            href={personalInfo.resumePath}
            download={personalInfo.resumeFileName}
            className="btn btn-ghost btn-sm navbar__desktop-cta"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`mobile-drawer__link ${activeId === link.id ? 'is-active' : ''}`}
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <a
            href={personalInfo.resumePath}
            download={personalInfo.resumeFileName}
            className="btn btn-primary"
            style={{ marginTop: '12px' }}
            onClick={handleLinkClick}
          >
            <Download size={18} aria-hidden="true" />
            <span>Download Resume (PDF)</span>
          </a>
        </nav>
      )}
    </header>
  );
}
