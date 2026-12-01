import {
  Compass,
  Map,
  PenTool,
  Terminal,
  CheckCircle2,
  Rocket,
  ArrowRight,
} from 'lucide-react';
import { steps } from '../data/process';
import { PROCESS_SECTION } from '../data/siteContent';
import './Process.css';

const STEP_ICONS = {
  '01': Compass,
  '02': Map,
  '03': PenTool,
  '04': Terminal,
  '05': CheckCircle2,
  '06': Rocket,
};

const STEP_THEMES = {
  '01': 'blue',
  '02': 'lavender',
  '03': 'coral',
  '04': 'amber',
  '05': 'mint',
  '06': 'launch',
};

export default function Process() {
  return (
    <section id="process" className="section process canvas-white" aria-labelledby="process-heading">
      <div className="container process__container">
        {/* Header with subtle 6-stage colour progression strip */}
        <div className="process__header">
          <div>
            <p className="eyebrow eyebrow--amber">{PROCESS_SECTION.eyebrow}</p>
            <h2
              className="section-heading process__heading"
              id="process-heading"
            >
              {PROCESS_SECTION.headingLine1}<br />{PROCESS_SECTION.headingLine2}
            </h2>
          </div>

          <div className="process__legend" aria-hidden="true">
            {steps.map((s) => (
              <span
                key={s.number}
                className={`process__legend-pill process__legend-pill--${STEP_THEMES[s.number]}`}
              >
                <span className="process__legend-num">{s.number}</span>
                <span className="process__legend-label">{s.title}</span>
              </span>
            ))}
          </div>
        </div>

        {/* 3x2 Studio Journey Grid */}
        <div className="process__grid" role="list" aria-label="Project process steps">
          {steps.map((step, index) => {
            const IconComponent = STEP_ICONS[step.number] || Compass;
            const theme = STEP_THEMES[step.number] || 'blue';
            const stepIndex = index + 1;

            return (
              <article
                key={step.number}
                className={`process-step process-step--${theme}`}
                role="listitem"
              >
                <div className="process-step__top">
                  <div className="process-step__marker" aria-hidden="true">
                    <span className="process-step__number">{step.number}</span>
                  </div>

                  <div className="process-step__right-meta">
                    <span className="process-step__icon" aria-hidden="true">
                      <IconComponent size={18} />
                    </span>
                    {stepIndex < steps.length && (
                      <span className="process-step__next" aria-hidden="true">
                        <ArrowRight size={14} />
                      </span>
                    )}
                  </div>
                </div>

                <div className="process-step__content">
                  <h3 className="process-step__title">{step.title}</h3>
                  <p className="process-step__description">{step.description}</p>
                </div>

                {/* Subtle 6-segment progression track */}
                <div className="process-step__progress" aria-hidden="true">
                  {steps.map((_, segIndex) => (
                    <span
                      key={segIndex}
                      className={`process-step__seg ${segIndex < stepIndex ? 'process-step__seg--filled' : ''}`}
                    />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
