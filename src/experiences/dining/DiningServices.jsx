import { useState } from 'react';
import {
  Plus,
  Minus,
  Check,
  Globe,
  Layers,
  TrendingUp,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { services } from '../../data/services';
import { SERVICES_SECTION } from '../../data/siteContent';
import { SprigOrnament } from './DiningOrnaments';
import {
  DINING_EASE,
  DINING_SPRING,
  menuExpand,
  sectionReveal,
} from './motionPresets';
import './DiningServices.css';

const COURSE_META = {
  '01': {
    course: 'Course I',
    category: 'Presence & Brand',
    filter: 'presence',
    theme: 'burgundy-featured',
    span: 'featured',
    Icon: Globe,
    featuredTag: 'Signature Selection',
  },
  '02': {
    course: 'Course II',
    category: 'Bespoke Systems',
    filter: 'systems',
    theme: 'terracotta',
    span: 'wide',
    Icon: Layers,
  },
  '03': {
    course: 'Course III',
    category: 'Strategy & Growth',
    filter: 'systems',
    theme: 'olive',
    span: 'compact',
    Icon: TrendingUp,
  },
  '04': {
    course: 'Course IV',
    category: 'Refresh & Upgrades',
    filter: 'presence',
    theme: 'butter',
    span: 'wide',
    Icon: RefreshCw,
  },
  '05': {
    course: 'Course V',
    category: 'Ongoing Care',
    filter: 'care',
    theme: 'moss',
    span: 'compact',
    Icon: ShieldCheck,
  },
};

const MENU_FILTERS = [
  { id: 'all', label: 'Full Menu' },
  { id: 'presence', label: 'Web & Brand' },
  { id: 'systems', label: 'Custom & Growth' },
  { id: 'care', label: 'Maintenance' },
];

export default function DiningServices() {
  const [openId, setOpenId] = useState('01');
  const [activeFilter, setActiveFilter] = useState('all');

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  const visibleServices = services.filter((service) => {
    if (activeFilter === 'all') return true;
    return COURSE_META[service.id]?.filter === activeFilter;
  });

  return (
    <section
      id="services"
      className="section d-services d-canvas-cream"
      aria-labelledby="d-services-heading"
    >
      <div className="container">
        <motion.div className="d-menu-sheet" {...sectionReveal}>
          {/* Masthead */}
          <div className="d-menu-masthead">
            <div className="d-menu-masthead__left">
              <p className="d-eyebrow d-eyebrow--brass">
                <span className="d-eyebrow__diamond" aria-hidden="true" />
                {SERVICES_SECTION.eyebrow}
              </p>
              <h2 className="d-section-heading d-menu-masthead__title" id="d-services-heading">
                {SERVICES_SECTION.headingLine1}
                <br />
                <em>{SERVICES_SECTION.headingLine2}</em>
              </h2>
            </div>

            <div className="d-menu-masthead__right">
              <p className="d-menu-masthead__intro">{SERVICES_SECTION.intro}</p>
              <motion.div
                className="d-menu-masthead__ornament"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
                aria-hidden="true"
              >
                <SprigOrnament size={20} className="d-menu-masthead__sprig" />
                <span>Seasonal Studio Carte</span>
              </motion.div>
            </div>
          </div>

          <div className="d-menu-rule" aria-hidden="true" />

          {/* Interactive Category Filter */}
          <div className="d-menu-filter-bar" role="tablist" aria-label="Service categories">
            {MENU_FILTERS.map((f) => {
              const active = f.id === activeFilter;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(f.id);
                    const firstMatch = services.find((s) =>
                      f.id === 'all' ? true : COURSE_META[s.id]?.filter === f.id
                    );
                    if (firstMatch) setOpenId(firstMatch.id);
                  }}
                  className={`d-menu-filter__btn ${active ? 'd-menu-filter__btn--active' : ''}`}
                >
                  {active && (
                    <motion.span
                      layoutId="d-menu-filter-pill"
                      className="d-menu-filter__bg"
                      transition={DINING_SPRING}
                      aria-hidden="true"
                    />
                  )}
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>

          {/* Menu Grid */}
          <div className="d-menu-grid" role="list">
            {visibleServices.map((service) => {
              const meta = COURSE_META[service.id] || COURSE_META['01'];
              const isOpen = openId === service.id;
              const isFeatured = meta.span === 'featured' && activeFilter === 'all';
              const IconComponent = meta.Icon;

              return (
                <motion.div
                  key={service.id}
                  layout="position"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.24, ease: DINING_EASE }}
                  className={`d-dish d-dish--${meta.theme} d-dish--span-${activeFilter === 'all' ? meta.span : 'single'} ${isOpen ? 'd-dish--open' : ''}`}
                  role="listitem"
                >
                  <button
                    type="button"
                    className="d-dish__trigger"
                    onClick={() => toggle(service.id)}
                    aria-expanded={isOpen}
                    aria-controls={`d-dish-panel-${service.id}`}
                    id={`service-btn-${service.id}`}
                  >
                    <div className="d-dish__top">
                      <div className="d-dish__course-wrap">
                        <span className="d-dish__icon" aria-hidden="true">
                          <IconComponent size={17} />
                        </span>
                        <span className="d-dish__course-label">{meta.course}</span>
                        {meta.featuredTag && (
                          <span className="d-dish__sig-badge">{meta.featuredTag}</span>
                        )}
                      </div>

                      <span className="d-dish__leader" aria-hidden="true" />

                      <div className="d-dish__right-head">
                        <span className="d-dish__category">{meta.category}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.24, ease: DINING_EASE }}
                          className="d-dish__toggle"
                          aria-hidden="true"
                        >
                          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                        </motion.span>
                      </div>
                    </div>

                    <div className="d-dish__heading-block">
                      <span className="d-dish__index" aria-hidden="true">{service.id}</span>
                      <div className="d-dish__titles">
                        <h3 className="d-dish__title">{service.title}</h3>
                        <p className="d-dish__tagline">{service.tagline}</p>
                      </div>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`d-dish-panel-${service.id}`}
                        role="region"
                        aria-labelledby={`service-btn-${service.id}`}
                        variants={menuExpand}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="d-dish__panel"
                      >
                        <div className={`d-dish__body ${isFeatured ? 'd-dish__body--featured' : ''}`}>
                          <div className="d-dish__desc-col">
                            <span className="d-dish__notes-label">Overview</span>
                            <p className="d-dish__description">{service.description}</p>
                          </div>

                          <div className="d-dish__deliv-col">
                            <span className="d-dish__notes-label">Included Pairing</span>
                            <ul className="d-dish__deliverables" aria-label="Deliverables">
                              {service.deliverables.map((item, idx) => (
                                <motion.li
                                  key={item}
                                  initial={{ opacity: 0, x: -6 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    duration: 0.22,
                                    delay: idx * 0.04,
                                    ease: DINING_EASE,
                                  }}
                                  className="d-dish__deliverable"
                                >
                                  <span className="d-dish__bullet" aria-hidden="true">
                                    <Check size={13} strokeWidth={2.5} />
                                  </span>
                                  <span>{item}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
