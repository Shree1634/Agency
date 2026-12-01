import { useState } from 'react';
import {
  Compass,
  Map,
  PenTool,
  Terminal,
  CheckCircle2,
  Rocket,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { steps } from '../../data/process';
import { PROCESS_SECTION } from '../../data/siteContent';
import './HospitalityProcess.css';

const STAGE_THEMES = {
  '01': { roman: 'I', accent: 'terracotta', Icon: Compass },
  '02': { roman: 'II', accent: 'sage', Icon: Map },
  '03': { roman: 'III', accent: 'butter', Icon: PenTool },
  '04': { roman: 'IV', accent: 'burgundy', Icon: Terminal },
  '05': { roman: 'V', accent: 'sage', Icon: CheckCircle2 },
  '06': { roman: 'VI', accent: 'espresso', Icon: Rocket },
};

export default function HospitalityProcess() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentStep = steps[selectedIndex] || steps[0];
  const currentMeta = STAGE_THEMES[currentStep.number] || STAGE_THEMES['01'];
  const ActiveIcon = currentMeta.Icon;

  const progressPercent = ((selectedIndex + 1) / steps.length) * 100;

  return (
    <section
      id="process"
      className="section h-process h-canvas-cream"
      aria-labelledby="h-process-heading"
    >
      <div className="container">
        {/* Header */}
        <div className="h-process__header">
          <div>
            <p className="h-eyebrow">
              <span className="h-eyebrow__diamond" aria-hidden="true" />
              {PROCESS_SECTION.eyebrow}
            </p>
            <h2 className="h-section-heading h-process__heading" id="h-process-heading">
              {PROCESS_SECTION.headingLine1}
              <br />
              <em>{PROCESS_SECTION.headingLine2}</em>
            </h2>
          </div>

          <p className="h-process__hint">
            Select any stage below to inspect each step along our six-course workflow.
          </p>
        </div>

        {/* Interactive Connected Tasting Journey Rail */}
        <div className="h-rail-wrap">
          <div className="h-rail" role="tablist" aria-label="Tasting journey stages">
            {/* Background Connecting Track + Animated Fill Line */}
            <div className="h-rail__track" aria-hidden="true">
              <motion.div
                className="h-rail__fill"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {steps.map((step, idx) => {
              const meta = STAGE_THEMES[step.number] || STAGE_THEMES['01'];
              const active = idx === selectedIndex;

              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIndex(idx)}
                  className={`h-rail__node ${active ? 'h-rail__node--active' : ''} ${idx < selectedIndex ? 'h-rail__node--passed' : ''}`}
                >
                  {active && (
                    <motion.span
                      layoutId="h-rail-active-frame"
                      className="h-rail__active-frame"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="h-rail__roman" aria-hidden="true">{meta.roman}</span>
                  <span className="h-rail__label">{step.title}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Active Stage Spotlight Card */}
          <div className="h-spotlight" role="region" aria-live="polite" aria-label="Selected workflow stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.number}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className={`h-spotlight__inner h-spotlight__inner--${currentMeta.accent}`}
              >
                <div className="h-spotlight__left">
                  <span className="h-spotlight__course">
                    Course {currentMeta.roman} · Stage {currentStep.number} of 06
                  </span>
                  <h3 className="h-spotlight__title">{currentStep.title}</h3>
                  <p className="h-spotlight__desc">{currentStep.description}</p>
                </div>

                <div className="h-spotlight__right">
                  <div className="h-spotlight__badge" aria-hidden="true">
                    <ActiveIcon size={24} />
                  </div>
                  <div className="h-spotlight__controls">
                    <button
                      type="button"
                      className="h-spotlight__nav-btn"
                      onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
                      disabled={selectedIndex === 0}
                      aria-label="Previous stage"
                    >
                      <ArrowLeft size={15} aria-hidden="true" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      className="h-spotlight__nav-btn h-spotlight__nav-btn--next"
                      onClick={() => setSelectedIndex((i) => Math.min(steps.length - 1, i + 1))}
                      disabled={selectedIndex === steps.length - 1}
                      aria-label="Next stage"
                    >
                      <span>Next</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* All Six Stages Complete Tasting Sheet */}
        <div className="h-courses" role="list" aria-label="All project process stages">
          {steps.map((step, idx) => {
            const meta = STAGE_THEMES[step.number] || STAGE_THEMES['01'];
            const IconComponent = meta.Icon;
            const active = idx === selectedIndex;

            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`h-course-card h-course-card--${meta.accent} ${active ? 'h-course-card--active' : ''}`}
                role="listitem"
              >
                <div className="h-course-card__top">
                  <span className="h-course-card__num">
                    {meta.roman} / {step.number}
                  </span>
                  <span className="h-course-card__icon" aria-hidden="true">
                    <IconComponent size={16} />
                  </span>
                </div>
                <h4 className="h-course-card__title">{step.title}</h4>
                <p className="h-course-card__desc">{step.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
