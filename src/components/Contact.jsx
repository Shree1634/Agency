import { Mail, ArrowUpRight, Clock, Globe } from 'lucide-react';
import './Contact.css';

const INSTAGRAM_URL =
  'https://www.instagram.com/stick_dev?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==';
const EMAIL_ADDRESS = 'stick.dev26@gmail.com';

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
            <p className="eyebrow">Get in Touch</p>
            <h2
              className="section-heading contact__heading"
              id="contact-heading"
            >
              Let's discuss<br />your project.
            </h2>
            <p className="contact__subtext">
              Whether you have a clear brief or a business problem you want to
              solve with software, reach out directly and we will follow up
              promptly.
            </p>

            <div className="contact__meta-grid">
              <div className="contact__info contact__info--amber">
                <span className="contact__info-icon" aria-hidden="true">
                  <Clock size={16} />
                </span>
                <div>
                  <p className="contact__info-label">Response time</p>
                  <p className="contact__info-value">1-2 business days</p>
                </div>
              </div>
              <div className="contact__info contact__info--mint">
                <span className="contact__info-icon" aria-hidden="true">
                  <Globe size={16} />
                </span>
                <div>
                  <p className="contact__info-label">Serving businesses</p>
                  <p className="contact__info-value">Globally</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: direct channels */}
          <div className="contact__right">
            <div className="contact__channels">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="contact__channel-card contact__channel-card--blue"
                aria-label={`Email stick_dev at ${EMAIL_ADDRESS}`}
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
                  <p className="contact__channel-label">Gmail</p>
                  <h3 className="contact__channel-title">{EMAIL_ADDRESS}</h3>
                  <p className="contact__channel-desc">
                    Send us your goals, timeline, or questions directly by email.
                  </p>
                </div>
              </a>

              <a
                href={INSTAGRAM_URL}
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
                  <p className="contact__channel-label">Instagram</p>
                  <h3 className="contact__channel-title">@stick_dev</h3>
                  <p className="contact__channel-desc">
                    Follow our updates or send a direct message to start a conversation.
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
