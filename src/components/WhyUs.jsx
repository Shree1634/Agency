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
import { WHY_US_CONTENT } from '../data/siteContent';
import './WhyUs.css';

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

export default function WhyUs() {
  return (
    <section id="why" className="section why-us canvas-ivory" aria-labelledby="whyus-heading">
      <div className="container why-us__container">
        {/* Split Header */}
        <div className="why-us__header">
          <div className="why-us__header-left">
            <p className="eyebrow eyebrow--mint">{WHY_US_CONTENT.eyebrow}</p>
            <h2
              className="section-heading why-us__heading"
              id="whyus-heading"
            >
              {WHY_US_CONTENT.headingLine1}<br />{WHY_US_CONTENT.headingLine2}
            </h2>
          </div>
          <p className="why-us__subtext">{WHY_US_CONTENT.subtext}</p>
        </div>

        {/* Full-Width 4-Column Bento Grid */}
        <div className="why-us__bento" role="list">
          {WHY_US_CONTENT.items.map((item) => {
            const IconComponent = ICONS[item.iconKey] || Target;
            const spanClass = item.colSpanDesktop === 2 ? 'why-card--span-2' : 'why-card--span-1';

            return (
              <article
                key={item.title}
                className={`why-card ${spanClass} why-card--${item.tone} why-card--accent-${item.accent}`}
                role="listitem"
              >
                <div className="why-card__top">
                  <span className="why-card__icon" aria-hidden="true">
                    <IconComponent size={18} />
                  </span>
                  <span className="why-card__index" aria-hidden="true">
                    {item.index}
                  </span>
                </div>
                <div className="why-card__content">
                  <h3 className="why-card__title">{item.title}</h3>
                  <p className="why-card__body">{item.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
