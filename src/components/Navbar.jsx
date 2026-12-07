import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { BRAND } from '../data/siteContent';
import StickmanMark from './StickmanMark';
import './Navbar.css';

function getScrollOffset() {
  return window.innerWidth <= 768 ? 72 : 88;
}

export default function Navbar({
  onNavigate,
  route = '/',
  experience = 'studio',
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const isDining = experience === 'dining';

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  /* Scroll state & active section tracking (cached offsets, zero scroll reflows) */
  useEffect(() => {
    let sectionOffsets = [];
    let rafId = 0;

    const measureSections = () => {
      const sections = document.querySelectorAll('section[id]');
      sectionOffsets = Array.from(sections, (sec) => ({
        id: sec.id,
        top: sec.offsetTop,
      }));
    };

    const evaluateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextScrolled = y > 20;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (!sectionOffsets.length) {
        setActiveSection((prev) => (prev === '' ? prev : ''));
        return;
      }

      const marker = y + window.innerHeight * 0.35;
      let current = 'home';
      for (let i = 0; i < sectionOffsets.length; i++) {
        if (sectionOffsets[i].top <= marker) {
          current = sectionOffsets[i].id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const scheduleScrollCheck = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(evaluateScroll);
      }
    };

    measureSections();
    evaluateScroll();

    const ro = new ResizeObserver(() => {
      measureSections();
      scheduleScrollCheck();
    });
    if (document.body) {
      ro.observe(document.body);
    }

    window.addEventListener('scroll', scheduleScrollCheck, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', scheduleScrollCheck);
    };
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
      const scrollWhenReady = (attempts = 0) => {
        const target = document.querySelector(href);
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
          return;
        }
        if (attempts < 20) {
          setTimeout(() => scrollWhenReady(attempts + 1), 45);
        }
      };
      setTimeout(() => scrollWhenReady(0), 60);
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
      <header
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${isDining ? 'navbar--dining' : ''}`}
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
                  {active && isDining && (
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
            className={`btn ${isDining ? 'navbar__cta--dining' : 'btn--primary'} navbar__cta`}
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Get in Touch
          </a>

          {/* Mobile hamburger (offset away from right-edge lamp pull cord) */}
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

        {/* Reading progress hairline in Dining experience */}
        {isDining && route === '/' && (
          <motion.div
            className="navbar__progress"
            style={{ scaleX: smoothProgress }}
            aria-hidden="true"
          />
        )}
      </header>

      {/* Mobile menu rendered outside header so backdrop-filter does not clip fixed drawer */}
      <div
        id="mobile-nav"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''} ${isDining ? 'navbar__mobile--dining' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="navbar__mobile-links" aria-label="Mobile navigation">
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
            className={`btn ${isDining ? 'navbar__cta--dining' : 'btn--primary'} navbar__mobile-cta`}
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
