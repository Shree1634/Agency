import { Globe2, Crosshair, Rocket } from 'lucide-react';
import './About.css';

const pillars = [
  {
    title: 'Global Reach',
    text: 'We work with businesses worldwide, delivering reliable software and web platforms built for international audiences.',
    iconKey: 'globe',
    accent: 'blue',
  },
  {
    title: 'Problem-First',
    text: 'Every solution starts with identifying the exact business issue to solve and aligning on clear outcomes.',
    iconKey: 'crosshair',
    accent: 'coral',
  },
  {
    title: 'Early-Stage Drive',
    text: 'Accessible pricing paired with full dedication, because your results are how we build our reputation.',
    iconKey: 'rocket',
    accent: 'amber',
  },
];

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
            <p className="eyebrow eyebrow--light">About Us</p>
            <h2
              className="section-heading about__heading"
              id="about-heading"
            >
              Software as a Service<br />built for real<br />business growth.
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
                <p>
                  stick_dev delivers Software as a Service for businesses across the globe.
                  We solve operational problems and build strong online presences that help
                  companies earn trust and grow.
                </p>
                <p>
                  Too many businesses lose customers to slow, dated, or disconnected
                  software and websites. We focus on replacing friction with clear,
                  dependable tools tailored to how your business works.
                </p>
                <p>
                  Every engagement starts by studying your goals, your customers, and
                  the bottlenecks holding your business back. From there, we design and
                  build practical software that strengthens both your operations and your
                  online presence.
                </p>
                <p>
                  We are an early-stage agency building our name on measurable outcomes.
                  Your project gets direct attention and 100% commitment from planning
                  through launch.
                </p>
              </div>
            </div>

            <div className="about__values">
              {pillars.map((pillar) => {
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
