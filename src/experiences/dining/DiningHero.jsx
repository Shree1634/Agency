import { useState, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import darkGardenHallImg from '../../assets/darkgarden2.jpg';
import { HERO_CONTENT } from '../../data/siteContent';
import { MenuCrestSeal, SprigOrnament } from './DiningOrnaments';
import { staggerContainer, fadeUp, DINING_EASE } from './motionPresets';
import './DiningHero.css';

const PLATES = [
  {
    id: 'table',
    label: 'Plate I · Artisan Table',
    src: '/dining/craft-table-detail.jpg',
    alt: 'Handcrafted ceramic tableware, sage plate, butter spoon, sourdough, and warm linen',
    note: 'Tactile stoneware, warm linen, and quiet attention to detail',
  },
  {
    id: 'mascot',
    label: 'Plate II · Studio Craft',
    src: '/stick-mascot-hero.jpg',
    alt: 'stick_dev mascot seated on a laptop surrounded by software interface cards',
    note: 'Custom engineering built cleanly behind every dining brand',
  },
];

export default function DiningHero() {
  const [plateId, setPlateId] = useState('table');
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const activePlate = PLATES.find((p) => p.id === plateId) || PLATES[0];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);
  const folioY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  const handleScroll = (href) => {
    const target = document.querySelector(href);
    if (target) {
      const offset = window.innerWidth <= 768 ? 72 : 88;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="d-hero d-canvas-forest"
      aria-label="Hero"
    >
      {/* Full-bleed luxury garden backdrop with controlled image mask reveal & scroll parallax */}
      <div className="d-hero__backdrop" aria-hidden="true">
        <motion.div
          className="d-hero__backdrop-clip"
          initial={prefersReducedMotion ? false : { clipPath: 'inset(0% 0% 4% 0%)', opacity: 0.72 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          transition={{ duration: 0.75, ease: DINING_EASE }}
        >
          <motion.img
            src={darkGardenHallImg}
            alt=""
            className="d-hero__backdrop-img"
            style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
            loading="eager"
            decoding="async"
          />
        </motion.div>
        <div className="d-hero__backdrop-scrim" />
      </div>

      {/* Independent subtle architectural rules */}
      <div className="d-hero__decor" aria-hidden="true">
        <div className="d-hero__rule-vertical" />
        <motion.div
          className="d-hero__brass-accent"
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, ease: DINING_EASE }}
        />
      </div>

      <div className="container d-hero__inner">
        {/* Asymmetric Left Editorial Copy Column */}
        <motion.div
          className="d-hero__copy"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="d-hero__meta-strip">
            <span className="d-eyebrow d-eyebrow--cream">
              <span className="d-eyebrow__diamond" aria-hidden="true" />
              {HERO_CONTENT.eyebrow}
            </span>
            <span className="d-hero__meta-divider" aria-hidden="true" />
            <span className="d-hero__edition">Edition 02 · Dining</span>
          </motion.div>

          <h1 className="d-hero__headline">
            <motion.span variants={fadeUp} className="d-hero__line">
              {HERO_CONTENT.headlineLead}
            </motion.span>
            <motion.span variants={fadeUp} className="d-hero__line">
              <em className="d-hero__emphasis">
                {HERO_CONTENT.headlineEmphasis}
                <motion.span
                  className="d-hero__emphasis-bar"
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.45, delay: 0.28, ease: DINING_EASE }}
                  aria-hidden="true"
                />
              </em>{' '}
              <span>{HERO_CONTENT.headlineMid}</span>
            </motion.span>
            <motion.span variants={fadeUp} className="d-hero__line">
              {HERO_CONTENT.headlineEnd}
            </motion.span>
          </h1>

          <motion.p variants={fadeUp} className="d-hero__subtext">
            {HERO_CONTENT.subtext}
          </motion.p>

          <motion.div variants={fadeUp} className="d-hero__actions">
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              className="d-btn d-btn--butter d-hero__cta-primary"
              onClick={() => handleScroll('#contact')}
              id="hero-cta-primary"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight size={16} className="d-hero__cta-arrow" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              className="d-btn d-btn--cream-glass"
              onClick={() => handleScroll('#services')}
              id="hero-cta-secondary"
            >
              {HERO_CONTENT.secondaryCta}
            </motion.button>
          </motion.div>

          <motion.div variants={fadeUp} className="d-hero__anchor">
            <motion.span
              className="d-hero__anchor-ornament"
              whileHover={{ rotate: 14, scale: 1.08 }}
              transition={{ duration: 0.25 }}
            >
              <SprigOrnament size={18} className="d-hero__anchor-icon" />
            </motion.span>
            <span className="d-hero__anchor-rule" aria-hidden="true" />
            <span className="d-hero__anchor-text">{HERO_CONTENT.scrollHint}</span>
          </motion.div>
        </motion.div>

        {/* Asymmetric Right Layered Editorial Folio with Subtle Scroll Depth */}
        <motion.div
          className="d-hero__visual"
          style={prefersReducedMotion ? undefined : { y: folioY }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.56, delay: 0.14, ease: DINING_EASE }}
        >
          <div className="d-hero__mat-back" aria-hidden="true" />

          <div className="d-hero__folio">
            <div className="d-hero__plate-bar" role="tablist" aria-label="Hero showcase plates">
              {PLATES.map((plate) => {
                const active = plate.id === plateId;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPlateId(plate.id)}
                    className={`d-hero__plate-tab ${active ? 'd-hero__plate-tab--active' : ''}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="d-hero-plate-indicator"
                        className="d-hero__plate-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{plate.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="d-hero__frame">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlate.id}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.26, ease: DINING_EASE }}
                  className="d-hero__media-wrap"
                >
                  <img
                    src={activePlate.src}
                    alt={activePlate.alt}
                    className={`d-hero__img ${activePlate.id === 'mascot' ? 'd-hero__img--mascot' : ''}`}
                    loading="eager"
                    decoding="async"
                  />
                </motion.div>
              </AnimatePresence>
              <span className="d-hero__plate-note">{activePlate.note}</span>
            </div>

            <div className="d-hero__stamp">
              <div className="d-hero__stamp-seal" aria-hidden="true">
                <MenuCrestSeal size={48} />
              </div>
              <div className="d-hero__stamp-text">
                <div className="d-hero__stamp-title">
                  <span>{HERO_CONTENT.visualLabelLeft}</span>
                  <span className="d-hero__stamp-plus">+</span>
                  <span>{HERO_CONTENT.visualLabelRight}</span>
                </div>
                <p className="d-hero__stamp-sub">{HERO_CONTENT.visualSubtext}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
