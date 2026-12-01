import { Globe2, Crosshair, Rocket } from 'lucide-react';
import { ABOUT_CONTENT } from '../../data/siteContent';
import './HospitalityAbout.css';

const PILLAR_ICONS = {
  globe: Globe2,
  crosshair: Crosshair,
  rocket: Rocket,
};

const PILLAR_ACCENTS = ['terracotta', 'sage', 'butter'];

export default function HospitalityAbout() {
  return (
    <section
      id="about"
      className="section h-about h-canvas-espresso"
      aria-labelledby="h-about-heading"
    >
      <div className="container">
        <div className="h-about__layout">
          {/* Left Sticky Editorial Header & Print Photo */}
          <div className="h-about__left">
            <p className="h-eyebrow h-eyebrow--cream">
              <span className="h-eyebrow__diamond" aria-hidden="true" />
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2
              className="h-section-heading h-section-heading--cream h-about__heading"
              id="h-about-heading"
            >
              {ABOUT_CONTENT.headingLines[0]}
              <br />
              {ABOUT_CONTENT.headingLines[1]}
              <br />
              <em>{ABOUT_CONTENT.headingLines[2]}</em>
            </h2>

            <figure className="h-about__photo-card">
              <div className="h-about__photo-frame">
                <img
                  src="/hospitality/craft-table-detail.jpg"
                  alt="Craft ceramics, warm sourdough, and brass tableware on an oak table"
                  className="h-about__photo"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="h-about__caption">
                Software crafted with the care of an independent kitchen
              </figcaption>
            </figure>
          </div>

          {/* Right Manifesto Card + Three Values */}
          <div className="h-about__right">
            <div className="h-about__manifesto">
              <div className="h-about__copy">
                {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            </div>

            <div className="h-about__pillars">
              {ABOUT_CONTENT.pillars.map((pillar, idx) => {
                const IconComponent = PILLAR_ICONS[pillar.iconKey] || Globe2;
                const accent = PILLAR_ACCENTS[idx] || 'terracotta';

                return (
                  <div key={pillar.title} className={`h-pillar h-pillar--${accent}`}>
                    <span className="h-pillar__icon" aria-hidden="true">
                      <IconComponent size={18} />
                    </span>
                    <h3 className="h-pillar__title">{pillar.title}</h3>
                    <p className="h-pillar__text">{pillar.text}</p>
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
