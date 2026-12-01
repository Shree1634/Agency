import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT } from '../data/siteContent';
import './Hero.css';

export default function Hero() {
  const handleScroll = (href) => {
    const target = document.querySelector(href);
    if (target) {
      const offset = window.innerWidth <= 768 ? 72 : 88;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero canvas-ivory" aria-label="Hero">
      {/* Restrained geometric studio accents */}
      <div className="hero__geo" aria-hidden="true">
        <span className="hero__geo-block hero__geo-block--blue" />
        <span className="hero__geo-block hero__geo-block--amber" />
        <span className="hero__geo-block hero__geo-block--mint" />
      </div>

      <div className="container hero__inner">
        {/* Left column: copy (first on mobile) */}
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="hero__headline display-heading">
            {HERO_CONTENT.headlineLead}<br />
            <em>{HERO_CONTENT.headlineEmphasis}</em> {HERO_CONTENT.headlineMid}<br />
            {HERO_CONTENT.headlineEnd}
          </h1>

          <p className="hero__subtext">
            {HERO_CONTENT.subtext}
          </p>

          <div className="hero__actions">
            <button
              className="btn btn--primary"
              onClick={() => handleScroll('#contact')}
              id="hero-cta-primary"
              aria-label="Get in touch"
            >
              {HERO_CONTENT.primaryCta}
            </button>
            <button
              className="btn btn--outline"
              onClick={() => handleScroll('#services')}
              id="hero-cta-secondary"
              aria-label="Explore our services"
            >
              {HERO_CONTENT.secondaryCta} <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right column: mascot showcase (below text on mobile) */}
        <div className="hero__visual">
          <div className="hero__visual-card">
            {/* Restrained UI-inspired window header bar */}
            <div className="hero__visual-chrome" aria-hidden="true">
              <div className="hero__visual-dots">
                <span className="hero__dot hero__dot--coral" />
                <span className="hero__dot hero__dot--amber" />
                <span className="hero__dot hero__dot--mint" />
              </div>
              <div className="hero__visual-palette">
                <span className="hero__swatch hero__swatch--blue" />
                <span className="hero__swatch hero__swatch--coral" />
                <span className="hero__swatch hero__swatch--amber" />
                <span className="hero__swatch hero__swatch--mint" />
              </div>
            </div>

            <div className="hero__visual-media">
              <img
                src="/stick-mascot-hero.jpg"
                alt="stick_dev mascot seated on a laptop surrounded by software interface cards"
                className="hero__mascot-hero-img"
                loading="eager"
                decoding="async"
              />
            </div>

            <div className="hero__visual-caption">
              <div className="hero__visual-mark">
                <span className="hero__visual-mark-display">{HERO_CONTENT.visualLabelLeft}</span>
                <span className="hero__visual-mark-accent">+</span>
                <span className="hero__visual-mark-display">{HERO_CONTENT.visualLabelRight}</span>
              </div>
              <div className="hero__visual-subtext">
                {HERO_CONTENT.visualSubtext}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll anchor */}
      <div className="hero__bottom">
        <div className="container">
          <div className="hero__scroll-hint">
            <div className="hero__scroll-bar" aria-hidden="true">
              <span className="hero__scroll-seg hero__scroll-seg--blue" />
              <span className="hero__scroll-seg hero__scroll-seg--coral" />
              <span className="hero__scroll-seg hero__scroll-seg--amber" />
            </div>
            <span className="hero__scroll-text">{HERO_CONTENT.scrollHint}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
