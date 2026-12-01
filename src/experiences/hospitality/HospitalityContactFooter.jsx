import { Mail, ArrowUpRight, Clock, Globe } from 'lucide-react';
import { BRAND, CONTACT_CONTENT, FOOTER_CONTENT } from '../../data/siteContent';
import StickmanMark from '../../components/StickmanMark';
import { MenuCrestSeal } from './HospitalityOrnaments';
import './HospitalityContactFooter.css';

const COPYRIGHT_YEAR = new Date().getFullYear();

const InstagramIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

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
    }, 90);
    return;
  }
  const target = document.querySelector(href);
  if (target) {
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
};

export function HospitalityClosingCta() {
  return (
    <section className="section h-closing h-canvas-burgundy" aria-label="Call to action">
      <div className="container">
        <div className="h-closing__folio">
          <div className="h-closing__inner">
            <div className="h-closing__seal" aria-hidden="true">
              <MenuCrestSeal size={60} />
            </div>

            <div className="h-closing__copy">
              <p className="h-eyebrow h-eyebrow--cream">
                <span className="h-eyebrow__diamond" aria-hidden="true" />
                {FOOTER_CONTENT.ctaEyebrow}
              </p>
              <h2 className="h-section-heading h-section-heading--cream h-closing__heading">
                {FOOTER_CONTENT.ctaHeadingLine1}
                <br />
                <em>{FOOTER_CONTENT.ctaHeadingEmphasis}</em>
              </h2>
            </div>

            <a
              href="#contact"
              className="h-btn h-btn--butter h-closing__btn"
              onClick={(e) => {
                e.preventDefault();
                handleSectionLink('#contact');
              }}
              id="h-closing-cta"
            >
              <span>{FOOTER_CONTENT.ctaButton}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HospitalityContact() {
  return (
    <section
      id="contact"
      className="section h-contact h-canvas-cream"
      aria-labelledby="h-contact-heading"
    >
      <div className="container">
        <div className="h-contact__layout">
          {/* Left Correspondence Intro */}
          <div className="h-contact__left">
            <p className="h-eyebrow h-eyebrow--sage">
              <span className="h-eyebrow__diamond" aria-hidden="true" />
              {CONTACT_CONTENT.eyebrow}
            </p>
            <h2 className="h-section-heading h-contact__heading" id="h-contact-heading">
              {CONTACT_CONTENT.headingLine1}
              <br />
              <em>{CONTACT_CONTENT.headingLine2}</em>
            </h2>
            <p className="h-contact__subtext">{CONTACT_CONTENT.subtext}</p>

            <div className="h-contact__meta-grid">
              <div className="h-contact__meta-tile h-contact__meta-tile--butter">
                <span className="h-contact__meta-icon" aria-hidden="true">
                  <Clock size={16} />
                </span>
                <div>
                  <p className="h-contact__meta-label">Response time</p>
                  <p className="h-contact__meta-value">{BRAND.responseTime}</p>
                </div>
              </div>
              <div className="h-contact__meta-tile h-contact__meta-tile--sage">
                <span className="h-contact__meta-icon" aria-hidden="true">
                  <Globe size={16} />
                </span>
                <div>
                  <p className="h-contact__meta-label">Serving businesses</p>
                  <p className="h-contact__meta-value">{BRAND.serving}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Direct Channel Cards */}
          <div className="h-contact__channels">
            <a
              href={`mailto:${BRAND.email}`}
              className="h-channel h-channel--terracotta"
              aria-label={`Email stick_dev at ${BRAND.email}`}
            >
              <div className="h-channel__top">
                <span className="h-channel__icon" aria-hidden="true">
                  <Mail size={20} />
                </span>
                <span className="h-channel__arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
              <div className="h-channel__body">
                <p className="h-channel__label">{CONTACT_CONTENT.channels.email.label}</p>
                <h3 className="h-channel__title">{BRAND.email}</h3>
                <p className="h-channel__desc">{CONTACT_CONTENT.channels.email.description}</p>
              </div>
            </a>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-channel h-channel--sage"
              aria-label="Message stick_dev on Instagram"
            >
              <div className="h-channel__top">
                <span className="h-channel__icon" aria-hidden="true">
                  <InstagramIcon />
                </span>
                <span className="h-channel__arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
              <div className="h-channel__body">
                <p className="h-channel__label">{CONTACT_CONTENT.channels.instagram.label}</p>
                <h3 className="h-channel__title">{BRAND.instagramHandle}</h3>
                <p className="h-channel__desc">{CONTACT_CONTENT.channels.instagram.description}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HospitalityFooter({ onNavigate }) {
  return (
    <footer className="h-footer" role="contentinfo" aria-label="Site footer">
      <div className="container h-footer__grid">
        <div className="h-footer__brand">
          <div className="h-footer__logo">
            <span className="h-footer__logo-mark" aria-hidden="true">
              <StickmanMark size={20} experience="hospitality" />
            </span>
            <span className="h-footer__logo-text">{BRAND.name}</span>
          </div>
          <p className="h-footer__tagline">{FOOTER_CONTENT.tagline}</p>
        </div>

        <nav className="h-footer__col" aria-label="Footer navigation">
          <h3 className="h-footer__heading">Navigation</h3>
          <ul className="h-footer__links">
            {BRAND.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="h-footer__link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSectionLink(link.href, onNavigate);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="h-footer__col">
          <h3 className="h-footer__heading">Services</h3>
          <ul className="h-footer__links">
            {FOOTER_CONTENT.serviceLinks.map((service) => (
              <li key={service}>
                <a
                  href="#services"
                  className="h-footer__link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSectionLink('#services', onNavigate);
                  }}
                >
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="h-footer__col">
          <h3 className="h-footer__heading">Contact</h3>
          <ul className="h-footer__contact-list">
            <li>
              <span className="h-footer__contact-label">Email</span>
              <a href={`mailto:${BRAND.email}`} className="h-footer__link">
                {BRAND.email}
              </a>
            </li>
            <li>
              <span className="h-footer__contact-label">Instagram</span>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-footer__link"
              >
                {BRAND.instagramHandle}
              </a>
            </li>
            <li>
              <span className="h-footer__contact-label">Availability</span>
              <span className="h-footer__contact-value">{BRAND.availability}</span>
            </li>
            <li>
              <span className="h-footer__contact-label">Serving</span>
              <span className="h-footer__contact-value">{BRAND.serving}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="h-footer__bottom">
        <div className="container h-footer__bottom-inner">
          <p className="h-footer__copy">
            &copy; {COPYRIGHT_YEAR} {BRAND.name}. All rights reserved.
          </p>
          <div className="h-footer__bottom-links">
            <a
              href="/privacy"
              className="h-footer__bottom-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy');
              }}
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="h-footer__bottom-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms');
              }}
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
