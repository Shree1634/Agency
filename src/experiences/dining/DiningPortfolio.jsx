import {
  ArrowUpRight,
  Building2,
  Film,
  Images,
  Layers,
  LayoutGrid,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_CONTENT } from '../../data/siteContent';
import { SprigOrnament } from './DiningOrnaments';
import { DINING_EASE, sectionReveal } from './motionPresets';
import './DiningPortfolio.css';

const CAPABILITY_ICONS = {
  film: Film,
  building: Building2,
  layers: Layers,
  layout: LayoutGrid,
  images: Images,
};

function DiningArchitecturalPlate() {
  const project = PORTFOLIO_CONTENT.featuredProject;

  return (
    <div className="d-portfolio-plate" aria-hidden="true">
      <div className="d-portfolio-plate__bar">
        <span className="d-portfolio-plate__kicker">
          <SprigOrnament size={15} />
          <span>Plate {project.index} · Architecture</span>
        </span>
        <span className="d-portfolio-plate__host">{project.displayHost}</span>
      </div>

      <div className="d-portfolio-plate__stage">
        <svg
          viewBox="0 0 460 276"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="d-portfolio-plate__svg"
        >
          {/* Drafting datum lines */}
          <line x1="22" y1="238" x2="438" y2="238" stroke="rgba(248, 243, 233, 0.24)" strokeWidth="1.5" />
          <line x1="66" y1="22" x2="66" y2="252" stroke="rgba(168, 139, 89, 0.25)" strokeDasharray="4 4" />
          <line x1="394" y1="22" x2="394" y2="252" stroke="rgba(168, 139, 89, 0.25)" strokeDasharray="4 4" />

          {/* Plinth & entry arcade */}
          <rect x="74" y="202" width="312" height="36" rx="2" fill="#23372A" stroke="rgba(168, 139, 89, 0.48)" strokeWidth="1.4" />
          <line x1="126" y1="202" x2="126" y2="238" stroke="rgba(248, 243, 233, 0.16)" />
          <line x1="230" y1="202" x2="230" y2="238" stroke="rgba(248, 243, 233, 0.16)" />
          <line x1="334" y1="202" x2="334" y2="238" stroke="rgba(248, 243, 233, 0.16)" />

          {/* Main residential volumes */}
          <rect x="110" y="52" width="166" height="150" rx="2" fill="#18271E" stroke="rgba(248, 243, 233, 0.34)" strokeWidth="1.5" />
          <rect x="276" y="86" width="84" height="116" rx="2" fill="#1F3226" stroke="rgba(248, 243, 233, 0.28)" strokeWidth="1.5" />
          <rect x="134" y="32" width="96" height="20" rx="2" fill="#2A4032" stroke="rgba(233, 200, 120, 0.58)" strokeWidth="1.4" />

          {/* Floor plates */}
          <line x1="110" y1="82" x2="276" y2="82" stroke="rgba(248, 243, 233, 0.16)" />
          <line x1="110" y1="112" x2="276" y2="112" stroke="rgba(248, 243, 233, 0.16)" />
          <line x1="110" y1="142" x2="276" y2="142" stroke="rgba(248, 243, 233, 0.16)" />
          <line x1="110" y1="172" x2="276" y2="172" stroke="rgba(248, 243, 233, 0.16)" />
          <line x1="276" y1="112" x2="360" y2="112" stroke="rgba(248, 243, 233, 0.14)" />
          <line x1="276" y1="142" x2="360" y2="142" stroke="rgba(248, 243, 233, 0.14)" />
          <line x1="276" y1="172" x2="360" y2="172" stroke="rgba(248, 243, 233, 0.14)" />

          {/* Bay divisions */}
          <line x1="152" y1="52" x2="152" y2="202" stroke="rgba(248, 243, 233, 0.14)" />
          <line x1="194" y1="52" x2="194" y2="202" stroke="rgba(248, 243, 233, 0.14)" />
          <line x1="235" y1="52" x2="235" y2="202" stroke="rgba(248, 243, 233, 0.14)" />
          <line x1="318" y1="86" x2="318" y2="202" stroke="rgba(248, 243, 233, 0.12)" />

          {/* Floor highlight */}
          <rect
            className="d-portfolio-plate__band"
            x="110"
            y="112"
            width="250"
            height="30"
            fill="rgba(233, 200, 120, 0.22)"
            stroke="#E9C878"
            strokeWidth="1.5"
          />

          {/* Selected unit & room focus */}
          <rect x="156" y="116" width="34" height="22" rx="1.5" fill="rgba(201, 110, 82, 0.56)" stroke="#C96E52" strokeWidth="1" />
          <rect x="198" y="116" width="33" height="22" rx="1.5" fill="rgba(161, 165, 138, 0.42)" stroke="#A1A58A" strokeWidth="1" />

          {/* Floor callout */}
          <circle cx="360" cy="127" r="3.5" fill="#E9C878" />
          <line x1="364" y1="127" x2="404" y2="127" stroke="#E9C878" strokeWidth="1.2" />
          <rect x="372" y="100" width="58" height="20" rx="3" fill="#24382B" stroke="rgba(233, 200, 120, 0.6)" />
          <text x="401" y="113" textAnchor="middle" fill="#F8F3E9" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="600">
            FLOOR
          </text>
        </svg>

        <div className="d-portfolio-plate__legend">
          <span className="d-portfolio-plate__legend-item">
            <span className="d-portfolio-plate__swatch d-portfolio-plate__swatch--butter" />
            Floor Selection
          </span>
          <span className="d-portfolio-plate__legend-item">
            <span className="d-portfolio-plate__swatch d-portfolio-plate__swatch--terracotta" />
            Apartment View
          </span>
          <span className="d-portfolio-plate__legend-item">
            <span className="d-portfolio-plate__swatch d-portfolio-plate__swatch--moss" />
            Room Gallery
          </span>
        </div>
      </div>
    </div>
  );
}

export default function DiningPortfolio() {
  const prefersReducedMotion = useReducedMotion();
  const project = PORTFOLIO_CONTENT.featuredProject;

  return (
    <section
      id="portfolio"
      className="section d-portfolio d-canvas-cream"
      aria-labelledby="d-portfolio-heading"
    >
      <div className="container">
        <motion.div className="d-portfolio__header" {...sectionReveal}>
          <div>
            <p className="d-eyebrow d-eyebrow--brass">
              <span className="d-eyebrow__diamond" aria-hidden="true" />
              {PORTFOLIO_CONTENT.eyebrow}
            </p>
            <h2 className="d-section-heading d-portfolio__heading" id="d-portfolio-heading">
              {PORTFOLIO_CONTENT.headingLine1}
              <br />
              <em>{PORTFOLIO_CONTENT.headingLine2}</em>
            </h2>
          </div>
          <p className="d-portfolio__intro">{PORTFOLIO_CONTENT.intro}</p>
        </motion.div>

        <motion.a
          href={project.url}
          className="d-portfolio-folio"
          aria-label={`${project.title} - ${project.ctaLabel}`}
          initial={prefersReducedMotion ? false : { y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.42, ease: DINING_EASE }}
        >
          <div className="d-portfolio-folio__inner">
            <div className="d-portfolio-folio__copy">
              <div className="d-portfolio-folio__meta">
                <span className="d-portfolio-folio__num">{project.index}</span>
                <span className="d-portfolio-folio__category">{project.category}</span>
              </div>

              <div>
                <h3 className="d-portfolio-folio__title">{project.title}</h3>
                <p className="d-portfolio-folio__desc">{project.description}</p>
                <p className="d-portfolio-folio__overview">{project.overview}</p>
              </div>

              <ul
                className="d-portfolio-folio__capabilities"
                aria-label="Included showcase experiences"
              >
                {project.capabilities.map((cap) => {
                  const Icon = CAPABILITY_ICONS[cap.iconKey] || Layers;
                  return (
                    <li key={cap.label} className="d-portfolio-folio__cap">
                      <Icon size={14} aria-hidden="true" />
                      <span>{cap.label}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="d-portfolio-folio__footer">
                <div className="d-portfolio-folio__domain">
                  <span className="d-portfolio-folio__domain-label">Live Deployment</span>
                  <span className="d-portfolio-folio__domain-val">{project.displayHost}</span>
                </div>

                <span className="d-btn d-btn--terracotta d-portfolio-folio__cta">
                  <span>{project.ctaLabel}</span>
                  <ArrowUpRight size={16} className="d-portfolio-folio__arrow" aria-hidden="true" />
                </span>
              </div>
            </div>

            <DiningArchitecturalPlate />
          </div>
        </motion.a>
      </div>
    </section>
  );
}
