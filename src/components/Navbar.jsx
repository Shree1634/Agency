import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { BRAND } from '../data/siteContent';
import { EXPERIENCES } from '../experiences/registry';
import StickmanMark from './StickmanMark';
import './Navbar.css';

function getScrollOffset() {
  return window.innerWidth <= 768 ? 72 : 88;
}

export default function Navbar({
  onNavigate,
  route = '/',
  experience = 'studio',
  onSwitchExperience,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const isHospitality = experience === 'hospitality';

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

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
  }, [route, experience]);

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
      }, 90);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleExperienceChange = (nextId) => {
    if (nextId !== experience && onSwitchExperience) {
      onSwitchExperience(nextId);
    }
  };

  return (
    <>
      <motion.header
        layout
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${isHospitality ? 'navbar--hospitality' : ''}`}
        role="banner"
      >
        <div className="navbar__inner">
          {/* Logo */}
          <a
            href="#home"
            className="navbar__logo"
            aria-label="stick_dev Home"
            onClick={(e) => handleNavClick(e, '#home')}
          >
            <motion.span layout="position" className="navbar__logo-mark" aria-hidden="true">
              <StickmanMark size={22} experience={experience} />
            </motion.span>
            <motion.span layout="position" className="navbar__logo-text">
              {BRAND.name}
            </motion.span>
          </a>

          {/* Experience Switcher */}
          <div
            className="exp-switch"
            role="group"
            aria-label="Visual experience switcher"
          >
            {EXPERIENCES.map((exp) => {
              const active = exp.id === experience;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => handleExperienceChange(exp.id)}
                  className={`exp-switch__btn ${active ? 'exp-switch__btn--active' : ''}`}
                  aria-pressed={active}
                  title={`Switch to ${exp.name} experience`}
                >
                  {active && (
                    <motion.span
                      layoutId="exp-switch-pill"
                      className="exp-switch__indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="exp-switch__num" aria-hidden="true">{exp.number}</span>
                  <span className="exp-switch__label">{exp.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop nav */}
          <nav className="navbar__links" aria-label="Primary navigation">
            {BRAND.navLinks.map((link) => {
              const active = activeSection === link.href.slice(1) && route === '/';
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`navbar__link ${active ? 'navbar__link--active' : ''}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                  {active && isHospitality && (
                    <motion.span
                      layoutId="h-nav-underline"
                      className="navbar__link-bar"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* CTA */}
          <a
            href="#contact"
            className={`btn ${isHospitality ? 'navbar__cta--hospitality' : 'btn--primary'} navbar__cta`}
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Get in Touch
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="navbar__hamburger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Reading progress hairline in Hospitality experience */}
        {isHospitality && route === '/' && (
          <motion.div
            className="navbar__progress"
            style={{ scaleX: smoothProgress }}
            aria-hidden="true"
          />
        )}
      </motion.header>

      {/* Mobile menu rendered outside header so backdrop-filter does not clip fixed drawer */}
      <div
        id="mobile-nav"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''} ${isHospitality ? 'navbar__mobile--hospitality' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="navbar__mobile-links" aria-label="Mobile navigation">
          {/* Mobile Experience Selector */}
          <div className="navbar__mobile-exp">
            <span className="navbar__mobile-exp-title">Visual Experience</span>
            <div className="navbar__mobile-exp-list">
              {EXPERIENCES.map((exp) => {
                const active = exp.id === experience;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    className={`navbar__mobile-exp-card ${active ? 'navbar__mobile-exp-card--active' : ''}`}
                    onClick={() => {
                      handleExperienceChange(exp.id);
                      setMenuOpen(false);
                    }}
                    tabIndex={menuOpen ? 0 : -1}
                    aria-pressed={active}
                  >
                    <span className="navbar__mobile-exp-head">
                      <span>{exp.number}</span>
                      <span>{exp.name}</span>
                    </span>
                    <span className="navbar__mobile-exp-sub">{exp.tagline}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {BRAND.navLinks.map((link) => (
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
            className={`btn ${isHospitality ? 'navbar__cta--hospitality' : 'btn--primary'} navbar__mobile-cta`}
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
