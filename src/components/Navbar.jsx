import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import StickmanMark from './StickmanMark';
import './Navbar.css';

const navLinks = [
  { label: 'Home',     href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About',    href: '#about' },
  { label: 'Contact',  href: '#contact' },
];

function getScrollOffset() {
  return window.innerWidth <= 768 ? 72 : 88;
}

export default function Navbar({ onNavigate, route = '/' }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  /* Scroll state & active section tracking ---------------------- */
  useEffect(() => {
    const updateOnScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const sections = document.querySelectorAll('section[id]');
      if (!sections.length) {
        setActiveSection('');
        return;
      }

      const marker = y + window.innerHeight * 0.35;
      let current = 'home';
      sections.forEach((sec) => {
        if (sec.offsetTop <= marker) {
          current = sec.id;
        }
      });
      setActiveSection(current);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateOnScroll);
  }, [route]);

  /* Escape key handler & body scroll lock ----------------------- */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    if (!menuOpen) {
      return () => { document.body.style.overflow = ''; };
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const offset = getScrollOffset();

    if (window.location.pathname !== '/' && onNavigate) {
      onNavigate('/');
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
        <div className="navbar__inner">
          {/* Logo */}
          <a
            href="#home"
            className="navbar__logo"
            aria-label="stick_dev Home"
            onClick={(e) => handleNavClick(e, '#home')}
          >
            <span className="navbar__logo-mark" aria-hidden="true">
              <StickmanMark size={22} />
            </span>
            <span className="navbar__logo-text">stick_dev</span>
          </a>

          {/* Desktop nav */}
          <nav className="navbar__links" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`navbar__link ${activeSection === link.href.slice(1) ? 'navbar__link--active' : ''}`}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="#contact"
            className="btn btn--primary navbar__cta"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Get in Touch
          </a>

          {/* Mobile hamburger */}
          <button
            className="navbar__hamburger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile menu rendered outside header so backdrop-filter does not clip fixed drawer */}
      <div
        id="mobile-nav"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="navbar__mobile-links" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__mobile-link"
              onClick={(e) => handleNavClick(e, link.href)}
              tabIndex={menuOpen ? 0 : -1}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn--primary navbar__mobile-cta"
            onClick={(e) => handleNavClick(e, '#contact')}
            tabIndex={menuOpen ? 0 : -1}
          >
            Get in Touch
          </a>
        </nav>
      </div>
    </>
  );
}
