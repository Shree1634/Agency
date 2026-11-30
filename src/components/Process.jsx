import {
  Compass,
  Map,
  PenTool,
  Terminal,
  CheckCircle2,
  Rocket,
} from 'lucide-react';
import { steps } from '../data/process';
import './Process.css';

const STEP_ICONS = {
  '01': Compass,
  '02': Map,
  '03': PenTool,
  '04': Terminal,
  '05': CheckCircle2,
  '06': Rocket,
};

export default function Process() {
  return (
    <section id="process" className="section section--alt process canvas-light--alt" aria-labelledby="process-heading">
      <div className="container process__container">
        {/* Header */}
        <div className="process__header">
          <p className="eyebrow">How We Work</p>
          <h2
            className="section-heading process__heading glass-text--dark"
            id="process-heading"
          >
            A structured path<br />from discovery to launch.
          </h2>
        </div>

        {/* 3x2 Frosted Glass Bento Grid */}
        <div className="process__grid" role="list" aria-label="Project process steps">
          {steps.map((step) => {
            const IconComponent = STEP_ICONS[step.number] || Compass;

            return (
              <article
                key={step.number}
                className="process-step"
                role="listitem"
              >
                <div className="process-step__top">
                  <div className="process-step__marker" aria-hidden="true">
                    <span className="process-step__number">{step.number}</span>
                  </div>
                  <span className="process-step__icon" aria-hidden="true">
                    <IconComponent size={18} />
                  </span>
                </div>

                <div className="process-step__content">
                  <h3 className="process-step__title">{step.title}</h3>
                  <p className="process-step__description">{step.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
