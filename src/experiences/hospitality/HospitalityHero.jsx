import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_CONTENT } from '../../data/siteContent';
import { MenuCrestSeal, SprigOrnament } from './HospitalityOrnaments';
import './HospitalityHero.css';

const PLATES = [
  {
    id: 'table',
    label: 'Plate I · Atmosphere',
    src: '/hospitality/craft-table-detail.jpg',
    alt: 'Handcrafted ceramic tableware, sage plate, butter spoon, sourdough, and warm linen',
    note: 'Crafted hospitality warmth & tactile detail',
  },
  {
    id: 'mascot',
    label: 'Plate II · Studio Craft',
    src: '/stick-mascot-hero.jpg',
    alt: 'stick_dev mascot seated on a laptop surrounded by software interface cards',
    note: 'Engineering precision behind the brand',
  },
];

export default function HospitalityHero() {
  const [plateId, setPlateId] = useState('table');
  const activePlate = PLATES.find((p) => p.id === plateId) || PLATES[0];

  const handleScroll = (href) => {
    const target = document.querySelector(href);
    if (target) {
      const offset = window.innerWidth <= 768 ? 72 : 88;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="h-hero h-canvas-cream" aria-label="Hero">
      {/* Restrained geometric shapes inspired by print folios and stoneware */}
      <div className="h-hero__decor" aria-hidden="true">
        <div className="h-hero__shape h-hero__shape--sage" />
        <div className="h-hero__shape h-hero__shape--butter" />
        <div className="h-hero__rule-vertical" />
      </div>

      <div className="container h-hero__inner">
        {/* Asymmetric Left Editorial Copy Column (7 cols) */}
        <motion.div
          className="h-hero__copy"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="h-hero__meta-strip">
            <span className="h-eyebrow">
              <span className="h-eyebrow__diamond" aria-hidden="true" />
              {HERO_CONTENT.eyebrow}
            </span>
            <span className="h-hero__meta-divider" aria-hidden="true" />
            <span className="h-hero__edition">Edition 02 · Hospitality</span>
          </div>

          <h1 className="h-hero__headline">
            <span className="h-hero__line">{HERO_CONTENT.headlineLead}</span>
            <span className="h-hero__line">
              <em className="h-hero__emphasis">{HERO_CONTENT.headlineEmphasis}</em>{' '}
              <span>{HERO_CONTENT.headlineMid}</span>
            </span>
            <span className="h-hero__line">{HERO_CONTENT.headlineEnd}</span>
          </h1>

          <p className="h-hero__subtext">{HERO_CONTENT.subtext}</p>

          <div className="h-hero__actions">
            <button
              type="button"
              className="h-btn h-btn--terracotta h-hero__cta-primary"
              onClick={() => handleScroll('#contact')}
              id="hero-cta-primary"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight size={16} className="h-hero__cta-arrow" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="h-btn h-btn--espresso-outline"
              onClick={() => handleScroll('#services')}
              id="hero-cta-secondary"
            >
              {HERO_CONTENT.secondaryCta}
            </button>
          </div>

          <div className="h-hero__anchor">
            <SprigOrnament size={18} className="h-hero__anchor-icon" />
            <span className="h-hero__anchor-rule" aria-hidden="true" />
            <span className="h-hero__anchor-text">{HERO_CONTENT.scrollHint}</span>
          </div>
        </motion.div>

        {/* Asymmetric Right Visual Composition (5 cols) */}
        <motion.div
          className="h-hero__visual"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Decorative framed mat behind card */}
          <div className="h-hero__mat-back" aria-hidden="true" />

          <div className="h-hero__folio">
            {/* Folio Plate Selector Bar */}
            <div className="h-hero__plate-bar" role="tablist" aria-label="Hero showcase plates">
              {PLATES.map((plate) => {
                const active = plate.id === plateId;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPlateId(plate.id)}
                    className={`h-hero__plate-tab ${active ? 'h-hero__plate-tab--active' : ''}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="h-hero-plate-indicator"
                        className="h-hero__plate-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{plate.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Image Stage */}
            <div className="h-hero__frame">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlate.id}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="h-hero__media-wrap"
                >
                  <img
                    src={activePlate.src}
                    alt={activePlate.alt}
                    className={`h-hero__img ${activePlate.id === 'mascot' ? 'h-hero__img--mascot' : ''}`}
                    loading="eager"
                    decoding="async"
                  />
                </motion.div>
              </AnimatePresence>
              <span className="h-hero__plate-note">{activePlate.note}</span>
            </div>

            {/* Layered Espresso Brand Stamp Card */}
            <div className="h-hero__stamp">
              <div className="h-hero__stamp-seal" aria-hidden="true">
                <MenuCrestSeal size={48} />
              </div>
              <div className="h-hero__stamp-text">
                <div className="h-hero__stamp-title">
                  <span>{HERO_CONTENT.visualLabelLeft}</span>
                  <span className="h-hero__stamp-plus">+</span>
                  <span>{HERO_CONTENT.visualLabelRight}</span>
                </div>
                <p className="h-hero__stamp-sub">{HERO_CONTENT.visualSubtext}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
