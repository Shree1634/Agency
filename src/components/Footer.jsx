import { ArrowUpRight } from 'lucide-react';
import { BRAND, FOOTER_CONTENT } from '../data/siteContent';
import StickmanMark from './StickmanMark';
import './Footer.css';

const COPYRIGHT_YEAR = new Date().getFullYear();

const handleSectionLink = (href, onNavigate) => {
  const offset = window.innerWidth <= 768 ? 72 : 88;
  if (window.location.pathname !== '/') {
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

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer canvas-charcoal" role="contentinfo" aria-label="Site footer">
      {/* Pre-footer CTA bar */}
      <div className="footer__cta-bar">
        <div className="container">
          <div className="footer__cta-card">
            <div className="footer__cta-accent" aria-hidden="true">
              <span style={{ backgroundColor: 'var(--color-blue)' }} />
              <span style={{ backgroundColor: 'var(--color-coral)' }} />
              <span style={{ backgroundColor: 'var(--color-amber)' }} />
              <span style={{ backgroundColor: 'var(--color-mint)' }} />
            </div>
            <div className="footer__cta-text">
              <p className="eyebrow eyebrow--light">{FOOTER_CONTENT.ctaEyebrow}</p>
              <h2 className="footer__cta-heading">
                {FOOTER_CONTENT.ctaHeadingLine1}<br />
                <em>{FOOTER_CONTENT.ctaHeadingEmphasis}</em>
              </h2>
            </div>
            <a
              href="#contact"
              className="btn btn--amber footer__cta-btn"
              onClick={(e) => { e.preventDefault(); handleSectionLink('#contact', onNavigate); }}
              id="footer-cta"
              aria-label="Get in touch"
            >
              {FOOTER_CONTENT.ctaButton} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="footer__main">
        <div className="container footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-mark" aria-hidden="true">
                <StickmanMark size={20} />
              </span>
              <span className="footer__logo-text">{BRAND.name}</span>
            </div>
            <p className="footer__tagline">
              {FOOTER_CONTENT.tagline}
            </p>
          </div>

          {/* Navigation */}
          <nav className="footer__col" aria-label="Footer navigation">
            <h3 className="footer__col-heading">Navigation</h3>
            <ul className="footer__links">
              {BRAND.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="footer__link"
                    onClick={(e) => { e.preventDefault(); handleSectionLink(link.href, onNavigate); }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="footer__col">
            <h3 className="footer__col-heading">Services</h3>
            <ul className="footer__links">
              {FOOTER_CONTENT.serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="footer__link"
                    onClick={(e) => { e.preventDefault(); handleSectionLink('#services', onNavigate); }}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h3 className="footer__col-heading">Contact</h3>
            <ul className="footer__contact-list">
              <li>
                <span className="footer__contact-label">Email</span>
                <a href={`mailto:${BRAND.email}`} className="footer__link">
                  {BRAND.email}
                </a>
              </li>
              <li>
                <span className="footer__contact-label">Instagram</span>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  {BRAND.instagramHandle}
                </a>
              </li>
              <li>
                <span className="footer__contact-label">Availability</span>
                <span className="footer__contact-value">{BRAND.availability}</span>
              </li>
              <li>
                <span className="footer__contact-label">Serving</span>
                <span className="footer__contact-value">{BRAND.serving}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <div className="container footer__bottom-inner">
            <p className="footer__copy">
              &copy; {COPYRIGHT_YEAR} stick_dev. All rights reserved.
            </p>
            <div className="footer__bottom-links">
              <a
                href="/privacy"
                className="footer__bottom-link"
                onClick={(e) => { e.preventDefault(); onNavigate('/privacy'); }}
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="footer__bottom-link"
                onClick={(e) => { e.preventDefault(); onNavigate('/terms'); }}
              >
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
