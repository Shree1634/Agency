import { useRef } from 'react';
import { ArrowUpRight, Mail, Clock, Globe } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import darkGardenHallImg from '../../assets/darkgarden2.jpg';
import { BRAND, CONTACT_CONTENT, FOOTER_CONTENT } from '../../data/siteContent';
import StickmanMark from '../../components/StickmanMark';
import { SprigOrnament, MenuCrestSeal } from './DiningOrnaments';
import { DINING_EASE, sectionReveal, softScale } from './motionPresets';
import './DiningContactFooter.css';

const COPYRIGHT_YEAR = new Date().getFullYear();

const InstagramIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const scrollToTarget = (href, onNavigate) => {
  const offset = window.innerWidth <= 768 ? 72 : 88;
  if (onNavigate && window.location.pathname !== '/') {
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

export function DiningClosingCta({ onNavigate }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  return (
    <section
      ref={sectionRef}
      className="d-closing"
      aria-label="Start a project reservation"
    >
      <div className="container">
        <motion.div className="d-closing__frame" {...softScale}>
          {/* Parallax evening dining foliage image */}
          <div className="d-closing__backdrop" aria-hidden="true">
            <motion.img
              src={darkGardenHallImg}
              alt=""
              className="d-closing__backdrop-img"
              style={prefersReducedMotion ? undefined : { y: bgY }}
              loading="eager"
              decoding="async"
            />
            <div className="d-closing__backdrop-scrim" />
          </div>

          <div className="d-closing__inner">
            <div className="d-closing__copy">
              <p className="d-eyebrow d-eyebrow--cream">
                <span className="d-eyebrow__diamond" aria-hidden="true" />
                {FOOTER_CONTENT.ctaEyebrow}
              </p>
              <h2 className="d-section-heading d-section-heading--cream d-closing__heading">
                {FOOTER_CONTENT.ctaHeadingLine1}
                <br />
                <em>{FOOTER_CONTENT.ctaHeadingEmphasis}</em>
              </h2>
            </div>

            <motion.div
              className="d-closing__action"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.2, ease: DINING_EASE }}
            >
              <a
                href="#contact"
                id="d-closing-cta"
                className="d-btn d-btn--butter d-closing__btn"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#contact', onNavigate);
                }}
              >
                {FOOTER_CONTENT.ctaButton}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function DiningContact() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="section d-contact d-canvas-cream"
      aria-labelledby="d-contact-heading"
    >
      <div className="container">
        <div className="d-contact__grid">
          {/* Left Concierge Reservation Column */}
          <motion.div className="d-contact__left" {...sectionReveal}>
            <p className="d-eyebrow d-eyebrow--brass">
              <span className="d-eyebrow__diamond" aria-hidden="true" />
              {CONTACT_CONTENT.eyebrow}
            </p>
            <h2 className="d-section-heading d-contact__heading" id="d-contact-heading">
              {CONTACT_CONTENT.headingLine1}
              <br />
              <em>{CONTACT_CONTENT.headingLine2}</em>
            </h2>
            <p className="d-contact__subtext">{CONTACT_CONTENT.subtext}</p>

            <div className="d-contact__badges">
              <div className="d-contact__badge">
                <span className="d-contact__badge-icon" aria-hidden="true">
                  <Clock size={16} />
                </span>
                <div>
                  <p className="d-contact__badge-label">Response time</p>
                  <p className="d-contact__badge-value">{BRAND.responseTime}</p>
                </div>
              </div>

              <div className="d-contact__badge">
                <span className="d-contact__badge-icon" aria-hidden="true">
                  <Globe size={16} />
                </span>
                <div>
                  <p className="d-contact__badge-label">Serving businesses</p>
                  <p className="d-contact__badge-value">{BRAND.serving}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Direct Desk Channels */}
          <div className="d-contact__channels">
            <motion.a
              href={`mailto:${BRAND.email}`}
              className="d-channel d-channel--espresso"
              aria-label={`Email stick_dev at ${BRAND.email}`}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
              transition={{ duration: 0.22, ease: DINING_EASE }}
            >
              <div className="d-channel__top">
                <span className="d-channel__icon" aria-hidden="true">
                  <Mail size={20} />
                </span>
                <span className="d-channel__arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
              <div className="d-channel__body">
                <p className="d-channel__label">{CONTACT_CONTENT.channels.email.label}</p>
                <h3 className="d-channel__title">{BRAND.email}</h3>
                <p className="d-channel__desc">{CONTACT_CONTENT.channels.email.description}</p>
              </div>
            </motion.a>

            <motion.a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="d-channel d-channel--paper"
              aria-label="Message stick_dev on Instagram"
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
              transition={{ duration: 0.22, ease: DINING_EASE }}
            >
              <div className="d-channel__top">
                <span className="d-channel__icon" aria-hidden="true">
                  <InstagramIcon />
                </span>
                <span className="d-channel__arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
              <div className="d-channel__body">
                <p className="d-channel__label">{CONTACT_CONTENT.channels.instagram.label}</p>
                <h3 className="d-channel__title">{BRAND.instagramHandle}</h3>
                <p className="d-channel__desc">{CONTACT_CONTENT.channels.instagram.description}</p>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DiningFooter({ onNavigate }) {
  return (
    <footer className="d-footer" role="contentinfo" aria-label="Site footer">
      <div className="container">
        <div className="d-footer__top-rule" aria-hidden="true">
          <span className="d-footer__rule-line" />
          <span className="d-footer__rule-sprig">
            <SprigOrnament size={18} />
          </span>
          <span className="d-footer__rule-line" />
        </div>

        <div className="d-footer__grid">
          {/* Brand Signature */}
          <div className="d-footer__brand">
            <div className="d-footer__logo-row">
              <div className="d-footer__logo">
                <span className="d-footer__logo-mark" aria-hidden="true">
                  <StickmanMark size={20} experience="dining" />
                </span>
                <span className="d-footer__logo-text">{BRAND.name}</span>
              </div>
              <span className="d-footer__crest" aria-hidden="true">
                <MenuCrestSeal size={42} />
              </span>
            </div>
            <p className="d-footer__tagline">{FOOTER_CONTENT.tagline}</p>
          </div>

          {/* Navigation */}
          <nav className="d-footer__col" aria-label="Footer navigation">
            <h3 className="d-footer__col-heading">Navigation</h3>
            <ul className="d-footer__links">
              {BRAND.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="d-footer__link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(link.href, onNavigate);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="d-footer__col">
            <h3 className="d-footer__col-heading">Services</h3>
            <ul className="d-footer__links">
              {FOOTER_CONTENT.serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="d-footer__link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget('#services', onNavigate);
                    }}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="d-footer__col">
            <h3 className="d-footer__col-heading">Contact</h3>
            <ul className="d-footer__contact-list">
              <li>
                <span className="d-footer__contact-label">Email</span>
                <a href={`mailto:${BRAND.email}`} className="d-footer__link">
                  {BRAND.email}
                </a>
              </li>
              <li>
                <span className="d-footer__contact-label">Instagram</span>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-footer__link"
                >
                  {BRAND.instagramHandle}
                </a>
              </li>
              <li>
                <span className="d-footer__contact-label">Availability</span>
                <span className="d-footer__contact-value">{BRAND.availability}</span>
              </li>
              <li>
                <span className="d-footer__contact-label">Serving</span>
                <span className="d-footer__contact-value">{BRAND.serving}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-footer__bottom">
          <p className="d-footer__copy">&copy; {COPYRIGHT_YEAR} stick_dev. All rights reserved.</p>
          <div className="d-footer__bottom-links">
            <a
              href="/privacy"
              className="d-footer__bottom-link"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('/privacy');
              }}
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="d-footer__bottom-link"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('/terms');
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
