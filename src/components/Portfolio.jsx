import {
  ArrowUpRight,
  Building2,
  Film,
  Images,
  Layers,
  LayoutGrid,
} from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../data/siteContent';
import './Portfolio.css';

const CAPABILITY_ICONS = {
  film: Film,
  building: Building2,
  layers: Layers,
  layout: LayoutGrid,
  images: Images,
};

function ArchitecturalElevationVisual() {
  return (
    <div className="portfolio-preview" aria-hidden="true">
      <div className="portfolio-preview__chrome">
        <span className="portfolio-preview__dots">
          <span style={{ backgroundColor: 'var(--color-coral)' }} />
          <span style={{ backgroundColor: 'var(--color-amber)' }} />
          <span style={{ backgroundColor: 'var(--color-mint)' }} />
        </span>
        <span className="portfolio-preview__host">
          {PORTFOLIO_CONTENT.featuredProject.displayHost}
        </span>
        <span className="portfolio-preview__tag">Elevation</span>
      </div>

      <div className="portfolio-preview__canvas">
        <svg
          viewBox="0 0 460 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="portfolio-preview__svg"
        >
          {/* Architectural drafting axes */}
          <line x1="24" y1="242" x2="436" y2="242" stroke="rgba(248, 245, 239, 0.2)" strokeWidth="1.5" />
          <line x1="68" y1="24" x2="68" y2="254" stroke="rgba(248, 245, 239, 0.1)" strokeDasharray="4 4" />
          <line x1="392" y1="24" x2="392" y2="254" stroke="rgba(248, 245, 239, 0.1)" strokeDasharray="4 4" />

          {/* Lower podium & landscape terrace */}
          <rect x="76" y="206" width="308" height="36" rx="2" fill="#2A3644" stroke="rgba(248, 245, 239, 0.24)" strokeWidth="1.5" />
          <line x1="128" y1="206" x2="128" y2="242" stroke="rgba(248, 245, 239, 0.18)" />
          <line x1="230" y1="206" x2="230" y2="242" stroke="rgba(248, 245, 239, 0.18)" />
          <line x1="332" y1="206" x2="332" y2="242" stroke="rgba(248, 245, 239, 0.18)" />

          {/* Primary stepped tower silhouette */}
          <rect x="112" y="54" width="164" height="152" rx="2" fill="#1C2530" stroke="rgba(248, 245, 239, 0.34)" strokeWidth="1.5" />
          <rect x="276" y="88" width="84" height="118" rx="2" fill="#232E3C" stroke="rgba(248, 245, 239, 0.28)" strokeWidth="1.5" />

          {/* Penthouse crown */}
          <rect x="134" y="34" width="96" height="20" rx="2" fill="#293543" stroke="rgba(71, 123, 219, 0.65)" strokeWidth="1.5" />

          {/* Horizontal floor slab courses */}
          <line x1="112" y1="84" x2="276" y2="84" stroke="rgba(248, 245, 239, 0.16)" />
          <line x1="112" y1="114" x2="276" y2="114" stroke="rgba(248, 245, 239, 0.16)" />
          <line x1="112" y1="144" x2="276" y2="144" stroke="rgba(248, 245, 239, 0.16)" />
          <line x1="112" y1="174" x2="276" y2="174" stroke="rgba(248, 245, 239, 0.16)" />
          <line x1="276" y1="114" x2="360" y2="114" stroke="rgba(248, 245, 239, 0.14)" />
          <line x1="276" y1="144" x2="360" y2="144" stroke="rgba(248, 245, 239, 0.14)" />
          <line x1="276" y1="174" x2="360" y2="174" stroke="rgba(248, 245, 239, 0.14)" />

          {/* Vertical structural mullions */}
          <line x1="153" y1="54" x2="153" y2="206" stroke="rgba(248, 245, 239, 0.14)" />
          <line x1="194" y1="54" x2="194" y2="206" stroke="rgba(248, 245, 239, 0.14)" />
          <line x1="235" y1="54" x2="235" y2="206" stroke="rgba(248, 245, 239, 0.14)" />
          <line x1="318" y1="88" x2="318" y2="206" stroke="rgba(248, 245, 239, 0.12)" />

          {/* Interactive floor selection band */}
          <rect
            className="portfolio-preview__floor-band"
            x="112"
            y="114"
            width="248"
            height="30"
            fill="rgba(71, 123, 219, 0.26)"
            stroke="#6FA3FF"
            strokeWidth="1.5"
          />

          {/* Selected apartment view bays */}
          <rect x="157" y="118" width="33" height="22" rx="1.5" fill="rgba(242, 184, 75, 0.48)" stroke="#F2B84B" strokeWidth="1" />
          <rect x="198" y="118" width="33" height="22" rx="1.5" fill="rgba(121, 191, 166, 0.36)" stroke="#79BFA6" strokeWidth="1" />

          {/* Elevation callout guide */}
          <circle cx="360" cy="129" r="3.5" fill="#F2B84B" />
          <line x1="364" y1="129" x2="404" y2="129" stroke="#F2B84B" strokeWidth="1.2" />
          <rect x="372" y="102" width="58" height="20" rx="3" fill="#202A35" stroke="rgba(242, 184, 75, 0.55)" />
          <text x="401" y="115" textAnchor="middle" fill="#F8F5EF" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="600">
            FLOOR
          </text>
        </svg>

        <div className="portfolio-preview__legend">
          <span className="portfolio-preview__legend-item">
            <span className="portfolio-preview__swatch portfolio-preview__swatch--blue" />
            Floor Selector
          </span>
          <span className="portfolio-preview__legend-item">
            <span className="portfolio-preview__swatch portfolio-preview__swatch--amber" />
            Apartment View
          </span>
          <span className="portfolio-preview__legend-item">
            <span className="portfolio-preview__swatch portfolio-preview__swatch--mint" />
            Room Gallery
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const project = PORTFOLIO_CONTENT.featuredProject;

  return (
    <section
      id="portfolio"
      className="section portfolio canvas-ivory"
      aria-labelledby="portfolio-heading"
    >
      <div className="container portfolio__container">
        <div className="portfolio__header">
          <div>
            <p className="eyebrow eyebrow--mint">{PORTFOLIO_CONTENT.eyebrow}</p>
            <h2 className="section-heading portfolio__heading" id="portfolio-heading">
              {PORTFOLIO_CONTENT.headingLine1}
              <br />
              {PORTFOLIO_CONTENT.headingLine2}
            </h2>
          </div>
          <p className="portfolio__intro">{PORTFOLIO_CONTENT.intro}</p>
        </div>

        <a
          href={project.url}
          className="portfolio-card"
          aria-label={`${project.title} - ${project.ctaLabel}`}
        >
          <div className="portfolio-card__content">
            <div className="portfolio-card__meta">
              <span className="portfolio-card__index">{project.index}</span>
              <span className="portfolio-card__category">{project.category}</span>
            </div>

            <div className="portfolio-card__copy-block">
              <h3 className="portfolio-card__title">{project.title}</h3>
              <p className="portfolio-card__description">{project.description}</p>
              <p className="portfolio-card__overview">{project.overview}</p>
            </div>

            <ul className="portfolio-card__capabilities" aria-label="Included showcase experiences">
              {project.capabilities.map((cap) => {
                const Icon = CAPABILITY_ICONS[cap.iconKey] || Layers;
                return (
                  <li key={cap.label} className="portfolio-card__capability">
                    <Icon size={14} aria-hidden="true" />
                    <span>{cap.label}</span>
                  </li>
                );
              })}
            </ul>

            <div className="portfolio-card__footer">
              <div className="portfolio-card__domain">
                <span className="portfolio-card__domain-label">Live Showcase</span>
                <span className="portfolio-card__domain-value">{project.displayHost}</span>
              </div>

              <span className="btn btn--primary portfolio-card__cta">
                <span>{project.ctaLabel}</span>
                <ArrowUpRight size={16} className="portfolio-card__cta-icon" aria-hidden="true" />
              </span>
            </div>
          </div>

          <div className="portfolio-card__visual">
            <ArchitecturalElevationVisual />
          </div>
        </a>
      </div>
    </section>
  );
}
