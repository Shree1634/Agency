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
import { WHY_US_CONTENT } from '../../data/siteContent';
import './HospitalityWhyUs.css';

const CARD_LAYOUT = {
  '01': { span: 'lead', theme: 'espresso' },
  '02': { span: 'side', theme: 'white-terracotta' },
  '03': { span: 'third', theme: 'sage' },
  '04': { span: 'third', theme: 'white-ink' },
  '05': { span: 'third', theme: 'butter' },
  '06': { span: 'side', theme: 'terracotta' },
  '07': { span: 'lead', theme: 'white-burgundy' },
  '08': { span: 'banner', theme: 'burgundy' },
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

export default function HospitalityWhyUs() {
  return (
    <section
      id="why"
      className="section h-why h-canvas-oat"
      aria-labelledby="h-whyus-heading"
    >
      <div className="container">
        {/* Split Editorial Header */}
        <div className="h-why__header">
          <div>
            <p className="h-eyebrow h-eyebrow--sage">
              <span className="h-eyebrow__diamond" aria-hidden="true" />
              {WHY_US_CONTENT.eyebrow}
            </p>
            <h2 className="h-section-heading h-why__heading" id="h-whyus-heading">
              {WHY_US_CONTENT.headingLine1}
              <br />
              <em>{WHY_US_CONTENT.headingLine2}</em>
            </h2>
          </div>
          <p className="h-why__subtext">{WHY_US_CONTENT.subtext}</p>
        </div>

        {/* Editorial 12-Column Asymmetric Storytelling Spread */}
        <div className="h-why__spread" role="list">
          {WHY_US_CONTENT.items.map((item) => {
            const IconComponent = ICONS[item.iconKey] || Target;
            const cfg = CARD_LAYOUT[item.index] || { span: 'third', theme: 'white-ink' };

            return (
              <article
                key={item.index}
                className={`h-why-card h-why-card--span-${cfg.span} h-why-card--theme-${cfg.theme}`}
                role="listitem"
              >
                <div className="h-why-card__head">
                  <span className="h-why-card__icon" aria-hidden="true">
                    <IconComponent size={18} />
                  </span>
                  <span className="h-why-card__index" aria-hidden="true">
                    No. {item.index}
                  </span>
                </div>

                <div className="h-why-card__copy">
                  <h3 className="h-why-card__title">{item.title}</h3>
                  <p className="h-why-card__body">{item.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
