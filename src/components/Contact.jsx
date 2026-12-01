import { Mail, ArrowUpRight, Clock, Globe } from 'lucide-react';
import { BRAND, CONTACT_CONTENT } from '../data/siteContent';
import './Contact.css';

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

export default function Contact() {
  return (
    <section id="contact" className="section contact canvas-ivory" aria-labelledby="contact-heading">
      <div className="container contact__container">
        <div className="contact__layout">
          {/* Left: info + crisp metadata tiles */}
          <div className="contact__left">
            <p className="eyebrow">{CONTACT_CONTENT.eyebrow}</p>
            <h2
              className="section-heading contact__heading"
              id="contact-heading"
            >
              {CONTACT_CONTENT.headingLine1}<br />{CONTACT_CONTENT.headingLine2}
            </h2>
            <p className="contact__subtext">
              {CONTACT_CONTENT.subtext}
            </p>

            <div className="contact__meta-grid">
              <div className="contact__info contact__info--amber">
                <span className="contact__info-icon" aria-hidden="true">
                  <Clock size={16} />
                </span>
                <div>
                  <p className="contact__info-label">Response time</p>
                  <p className="contact__info-value">{BRAND.responseTime}</p>
                </div>
              </div>
              <div className="contact__info contact__info--mint">
                <span className="contact__info-icon" aria-hidden="true">
                  <Globe size={16} />
                </span>
                <div>
                  <p className="contact__info-label">Serving businesses</p>
                  <p className="contact__info-value">{BRAND.serving}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: direct channels */}
          <div className="contact__right">
            <div className="contact__channels">
              <a
                href={`mailto:${BRAND.email}`}
                className="contact__channel-card contact__channel-card--blue"
                aria-label={`Email stick_dev at ${BRAND.email}`}
              >
                <div className="contact__channel-top">
                  <span className="contact__channel-icon" aria-hidden="true">
                    <Mail size={20} />
                  </span>
                  <span className="contact__channel-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="contact__channel-body">
                  <p className="contact__channel-label">{CONTACT_CONTENT.channels.email.label}</p>
                  <h3 className="contact__channel-title">{BRAND.email}</h3>
                  <p className="contact__channel-desc">
                    {CONTACT_CONTENT.channels.email.description}
                  </p>
                </div>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel-card contact__channel-card--coral"
                aria-label="Message stick_dev on Instagram"
              >
                <div className="contact__channel-top">
                  <span className="contact__channel-icon" aria-hidden="true">
                    <InstagramIcon />
                  </span>
                  <span className="contact__channel-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="contact__channel-body">
                  <p className="contact__channel-label">{CONTACT_CONTENT.channels.instagram.label}</p>
                  <h3 className="contact__channel-title">{BRAND.instagramHandle}</h3>
                  <p className="contact__channel-desc">
                    {CONTACT_CONTENT.channels.instagram.description}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
