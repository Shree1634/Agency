import { useRef } from 'react';
import {
  Target,
  MessageSquare,
  Code2,
  Smartphone,
  Zap,
  CalendarCheck,
  FileCheck2,
  TrendingUp,
} from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import livingWallGardenImg from '../../assets/darkgarden.jpg';
import { WHY_US_CONTENT } from '../../data/siteContent';
import { SprigOrnament } from './DiningOrnaments';
import { DINING_EASE, imageReveal, sectionReveal } from './motionPresets';
import './DiningWhyUs.css';

const CARD_LAYOUT = {
  '01': { span: 'full', theme: 'forest' },
  '02': { span: 'half', theme: 'translucent-terracotta' },
  '03': { span: 'half', theme: 'olive' },
  '04': { span: 'half', theme: 'butter' },
  '05': { span: 'half', theme: 'espresso' },
  '06': { span: 'full', theme: 'terracotta' },
  '07': { span: 'half', theme: 'translucent-brass' },
  '08': { span: 'half', theme: 'burgundy' },
};

const ICONS = {
  target: Target,
  message: MessageSquare,
  code: Code2,
  smartphone: Smartphone,
  zap: Zap,
  calendar: CalendarCheck,
  fileCheck: FileCheck2,
  trendingUp: TrendingUp,
};

export default function DiningWhyUs() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const wallY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  return (
    <section
      id="why"
      ref={sectionRef}
      className="section d-why d-canvas-oat"
      aria-labelledby="d-whyus-heading"
    >
      <div className="container">
        <motion.div className="d-why__header" {...sectionReveal}>
          <div>
            <p className="d-eyebrow d-eyebrow--sage">
              <span className="d-eyebrow__diamond" aria-hidden="true" />
              {WHY_US_CONTENT.eyebrow}
            </p>
            <h2 className="d-section-heading d-why__heading" id="d-whyus-heading">
              {WHY_US_CONTENT.headingLine1}
              <br />
              <em>{WHY_US_CONTENT.headingLine2}</em>
            </h2>
          </div>
          <p className="d-why__subtext">{WHY_US_CONTENT.subtext}</p>
        </motion.div>

        <div className="d-why__layout">
          <aside className="d-why__atrium" aria-label="Dining room botanical atmosphere">
            <motion.div className="d-why__garden-card" {...sectionReveal}>
              <motion.div className="d-why__garden-frame" {...(prefersReducedMotion ? {} : imageReveal)}>
                <motion.img
                  src={livingWallGardenImg}
                  alt="Living botanical garden wall above timber slats and intimate dining tables"
                  className="d-why__garden-img"
                  style={prefersReducedMotion ? undefined : { y: wallY }}
                  loading="eager"
                  decoding="async"
                />
                <div className="d-why__garden-scrim" aria-hidden="true" />
              </motion.div>

              <div className="d-why__garden-plaque">
                <span className="d-why__garden-ornament" aria-hidden="true">
                  <SprigOrnament size={18} />
                </span>
                <p className="d-why__garden-title">Atmosphere &amp; Discipline</p>
                <p className="d-why__garden-note">
                  Calm structure paired with warm, grounded dining sensibilities.
                </p>
              </div>
            </motion.div>
          </aside>

          <div className="d-why__mosaic" role="list">
            {WHY_US_CONTENT.items.map((item, idx) => {
              const IconComponent = ICONS[item.iconKey] || Target;
              const cfg = CARD_LAYOUT[item.index] || { span: 'half', theme: 'translucent-brass' };

              return (
                <motion.article
                  key={item.index}
                  initial={prefersReducedMotion ? false : { y: 12 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{
                    duration: 0.36,
                    delay: (idx % 2) * 0.05,
                    ease: DINING_EASE,
                  }}
                  whileHover={{ y: -3 }}
                  className={`d-why-card d-why-card--span-${cfg.span} d-why-card--theme-${cfg.theme}`}
                  role="listitem"
                >
                  <div className="d-why-card__head">
                    <span className="d-why-card__icon" aria-hidden="true">
                      <IconComponent size={18} />
                    </span>
                    <span className="d-why-card__index" aria-hidden="true">
                      No. {item.index}
                    </span>
                  </div>

                  <div className="d-why-card__copy">
                    <h3 className="d-why-card__title">{item.title}</h3>
                    <p className="d-why-card__body">{item.body}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
