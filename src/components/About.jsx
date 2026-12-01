import { Globe2, Crosshair, Rocket } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/siteContent';
import './About.css';

const PILLAR_ICONS = {
  globe: Globe2,
  crosshair: Crosshair,
  rocket: Rocket,
};

export default function About() {
  return (
    <section id="about" className="section about canvas-charcoal" aria-labelledby="about-heading">
      <div className="container about__container">
        <div className="about__layout">
          {/* Left: sticky heading */}
          <div className="about__left">
            <p className="eyebrow eyebrow--light">{ABOUT_CONTENT.eyebrow}</p>
            <h2
              className="section-heading about__heading"
              id="about-heading"
            >
              {ABOUT_CONTENT.headingLines[0]}<br />
              {ABOUT_CONTENT.headingLines[1]}<br />
              {ABOUT_CONTENT.headingLines[2]}
            </h2>

            <div className="studio-bar about__bar" aria-hidden="true">
              <span style={{ width: '28px', backgroundColor: 'var(--color-blue)' }} />
              <span style={{ width: '18px', backgroundColor: 'var(--color-coral)' }} />
              <span style={{ width: '14px', backgroundColor: 'var(--color-amber)' }} />
              <span style={{ width: '10px', backgroundColor: 'var(--color-mint)' }} />
            </div>
          </div>

          {/* Right: dark charcoal editorial panel + pillars */}
          <div className="about__right">
            <div className="about__editorial-card">
              <div className="about__copy">
                {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="about__values">
              {ABOUT_CONTENT.pillars.map((pillar) => {
                const IconComponent = PILLAR_ICONS[pillar.iconKey] || Globe2;
                return (
                  <div key={pillar.title} className={`about__value about__value--${pillar.accent}`}>
                    <span className="about__value-icon" aria-hidden="true">
                      <IconComponent size={18} />
                    </span>
                    <h3 className="about__value-title">{pillar.title}</h3>
                    <p className="about__value-text">{pillar.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
