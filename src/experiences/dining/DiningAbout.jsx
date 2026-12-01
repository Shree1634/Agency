import { useRef } from 'react';
import { Globe2, Crosshair, Rocket } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import foliageBackdropImg from '../../assets/darkgarden.jpg';
import { ABOUT_CONTENT } from '../../data/siteContent';
import { SprigOrnament } from './DiningOrnaments';
import { DINING_EASE, imageReveal, sectionReveal, softScale } from './motionPresets';
import './DiningAbout.css';

const PILLAR_THEMES = [
  { theme: 'terracotta', Icon: Globe2 },
  { theme: 'moss', Icon: Crosshair },
  { theme: 'butter', Icon: Rocket },
];

export default function DiningAbout() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [-26, 26]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section d-about d-canvas-forest"
      aria-labelledby="d-about-heading"
    >
      {/* Parallax living foliage backdrop behind forest scrim */}
      <div className="d-about__backdrop" aria-hidden="true">
        <motion.img
          src={foliageBackdropImg}
          alt=""
          className="d-about__backdrop-img"
          style={prefersReducedMotion ? undefined : { y: bgY }}
          loading="eager"
          decoding="async"
        />
        <div className="d-about__backdrop-scrim" />
      </div>

      <div className="container d-about__container">
        <div className="d-about__layout">
          {/* Left Sticky Editorial Identity & Mascot Mat */}
          <div className="d-about__left">
            <motion.div className="d-about__title-wrap" {...sectionReveal}>
              <p className="d-eyebrow d-eyebrow--cream">
                <span className="d-eyebrow__diamond" aria-hidden="true" />
                {ABOUT_CONTENT.eyebrow}
              </p>

              <h2 className="d-section-heading d-section-heading--cream d-about__heading" id="d-about-heading">
                {ABOUT_CONTENT.headingLines[0]}
                <br />
                {ABOUT_CONTENT.headingLines[1]}
                <br />
                <em>{ABOUT_CONTENT.headingLines[2]}</em>
              </h2>
            </motion.div>

            {/* Warm White & Brass Matted Portrait Card */}
            <motion.figure className="d-about__mat" {...softScale}>
              <motion.div
                className="d-about__mat-frame"
                {...(prefersReducedMotion ? {} : imageReveal)}
              >
                <img
                  src="/stick-mascot-hero.jpg"
                  alt="stick_dev mascot seated at a workstation surrounded by software interface modules"
                  className="d-about__mat-img"
                  loading="eager"
                  decoding="async"
                />
              </motion.div>
              <figcaption className="d-about__mat-caption">
                <span className="d-about__mat-sprig" aria-hidden="true">
                  <SprigOrnament size={16} />
                </span>
                <span>Independent software partner &amp; digital atelier</span>
              </figcaption>
            </motion.figure>
          </div>

          {/* Right Editorial Manifesto & Botanical Pillars */}
          <div className="d-about__right">
            <motion.article
              className="d-about__manifesto"
              {...sectionReveal}
              aria-label="Our studio approach"
            >
              <div className="d-about__manifesto-head">
                <span className="d-about__manifesto-kicker">Studio Manifesto</span>
                <span className="d-about__manifesto-rule" aria-hidden="true" />
              </div>
              <div className="d-about__copy">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.article>

            <div className="d-about__pillars" role="list" aria-label="Core engineering principles">
              {ABOUT_CONTENT.pillars.map((pillar, index) => {
                const config = PILLAR_THEMES[index % PILLAR_THEMES.length];
                const IconComponent = config.Icon;

                return (
                  <motion.div
                    key={pillar.title}
                    role="listitem"
                    className={`d-pillar d-pillar--${config.theme}`}
                    initial={prefersReducedMotion ? false : { y: 12 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 0.14 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.06,
                      ease: DINING_EASE,
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  >
                    <div className="d-pillar__top">
                      <span className="d-pillar__icon" aria-hidden="true">
                        <IconComponent size={18} />
                      </span>
                      <span className="d-pillar__index" aria-hidden="true">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="d-pillar__title">{pillar.title}</h3>
                    <p className="d-pillar__text">{pillar.text}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
