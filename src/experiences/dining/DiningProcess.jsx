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
import {
  DINING_EASE,
  DINING_SPRING,
  editorialSlide,
  sectionReveal,
} from './motionPresets';
import './DiningProcess.css';

const STAGE_THEMES = {
  '01': { roman: 'I', accent: 'terracotta', Icon: Compass },
  '02': { roman: 'II', accent: 'olive', Icon: Map },
  '03': { roman: 'III', accent: 'brass', Icon: PenTool },
  '04': { roman: 'IV', accent: 'burgundy', Icon: Terminal },
  '05': { roman: 'V', accent: 'sage', Icon: CheckCircle2 },
  '06': { roman: 'VI', accent: 'forest', Icon: Rocket },
};

export default function DiningProcess() {
  const [state, setState] = useState({ index: 0, direction: 1 });
  const selectedIndex = state.index;
  const currentStep = steps[selectedIndex] || steps[0];
  const currentMeta = STAGE_THEMES[currentStep.number] || STAGE_THEMES['01'];
  const ActiveIcon = currentMeta.Icon;

  const progressPercent = ((selectedIndex + 1) / steps.length) * 100;

  const selectStage = (nextIdx) => {
    setState((prev) => ({
      index: nextIdx,
      direction: nextIdx >= prev.index ? 1 : -1,
    }));
  };

  return (
    <section
      id="process"
      className="section d-process d-canvas-paper"
      aria-labelledby="d-process-heading"
    >
      <div className="container">
        <motion.div className="d-process__header" {...sectionReveal}>
          <div>
            <p className="d-eyebrow d-eyebrow--brass">
              <span className="d-eyebrow__diamond" aria-hidden="true" />
              {PROCESS_SECTION.eyebrow}
            </p>
            <h2 className="d-section-heading d-process__heading" id="d-process-heading">
              {PROCESS_SECTION.headingLine1}
              <br />
              <em>{PROCESS_SECTION.headingLine2}</em>
            </h2>
          </div>

          <p className="d-process__hint">
            Select any course along the tasting path to inspect each milestone.
          </p>
        </motion.div>

        <div className="d-rail-wrap">
          <div className="d-rail" role="tablist" aria-label="Tasting journey stages">
            <div className="d-rail__connector" aria-hidden="true" />
            <div className="d-rail__track" aria-hidden="true">
              <motion.div
                className="d-rail__fill"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.36, ease: DINING_EASE }}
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
                  onClick={() => selectStage(idx)}
                  className={`d-rail__node ${active ? 'd-rail__node--active' : ''} ${idx < selectedIndex ? 'd-rail__node--passed' : ''}`}
                >
                  {active && (
                    <motion.span
                      layoutId="d-rail-active-frame"
                      className="d-rail__active-frame"
                      transition={DINING_SPRING}
                      aria-hidden="true"
                    />
                  )}
                  <span className="d-rail__roman" aria-hidden="true">{meta.roman}</span>
                  <span className="d-rail__label">{step.title}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Directional Spotlight Card */}
          <div className="d-spotlight" role="region" aria-live="polite" aria-label="Selected workflow stage">
            <AnimatePresence mode="wait" custom={state.direction}>
              <motion.div
                key={currentStep.number}
                custom={state.direction}
                variants={editorialSlide}
                initial="enter"
                animate="center"
                exit="exit"
                className={`d-spotlight__inner d-spotlight__inner--${currentMeta.accent}`}
              >
                <div className="d-spotlight__left">
                  <span className="d-spotlight__course">
                    Course {currentMeta.roman} · Stage {currentStep.number} of 06
                  </span>
                  <h3 className="d-spotlight__title">{currentStep.title}</h3>
                  <p className="d-spotlight__desc">{currentStep.description}</p>
                </div>

                <div className="d-spotlight__right">
                  <motion.div
                    initial={{ scale: 0.9, rotate: -6 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={DINING_SPRING}
                    className="d-spotlight__badge"
                    aria-hidden="true"
                  >
                    <ActiveIcon size={24} />
                  </motion.div>
                  <div className="d-spotlight__controls">
                    <button
                      type="button"
                      className="d-spotlight__nav-btn"
                      onClick={() => selectStage(Math.max(0, selectedIndex - 1))}
                      disabled={selectedIndex === 0}
                      aria-label="Previous stage"
                    >
                      <ArrowLeft size={15} aria-hidden="true" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      className="d-spotlight__nav-btn d-spotlight__nav-btn--next"
                      onClick={() => selectStage(Math.min(steps.length - 1, selectedIndex + 1))}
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
        <div className="d-courses" role="list" aria-label="All project process stages">
          {steps.map((step, idx) => {
            const meta = STAGE_THEMES[step.number] || STAGE_THEMES['01'];
            const IconComponent = meta.Icon;
            const active = idx === selectedIndex;

            return (
              <motion.button
                key={step.number}
                type="button"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: DINING_EASE }}
                onClick={() => selectStage(idx)}
                className={`d-course-card d-course-card--${meta.accent} ${active ? 'd-course-card--active' : ''}`}
                role="listitem"
              >
                <div className="d-course-card__top">
                  <span className="d-course-card__num">
                    {meta.roman} / {step.number}
                  </span>
                  <span className="d-course-card__icon" aria-hidden="true">
                    <IconComponent size={16} />
                  </span>
                </div>
                <h4 className="d-course-card__title">{step.title}</h4>
                <p className="d-course-card__desc">{step.description}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
