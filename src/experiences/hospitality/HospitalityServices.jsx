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
import { SprigOrnament } from './HospitalityOrnaments';
import './HospitalityServices.css';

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
    theme: 'sage',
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
    theme: 'ivory-border',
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

export default function HospitalityServices() {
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
      className="section h-services h-canvas-paper"
      aria-labelledby="h-services-heading"
    >
      <div className="container">
        {/* Outer Printed Menu Sheet Border */}
        <div className="h-menu-sheet">
          {/* Masthead */}
          <div className="h-menu-masthead">
            <div className="h-menu-masthead__left">
              <p className="h-eyebrow">
                <span className="h-eyebrow__diamond" aria-hidden="true" />
                {SERVICES_SECTION.eyebrow}
              </p>
              <h2 className="h-section-heading h-menu-masthead__title" id="h-services-heading">
                {SERVICES_SECTION.headingLine1}
                <br />
                <em>{SERVICES_SECTION.headingLine2}</em>
              </h2>
            </div>

            <div className="h-menu-masthead__right">
              <p className="h-menu-masthead__intro">{SERVICES_SECTION.intro}</p>
              <div className="h-menu-masthead__ornament" aria-hidden="true">
                <SprigOrnament size={20} />
                <span>Curated Digital Services</span>
              </div>
            </div>
          </div>

          <div className="h-menu-rule" aria-hidden="true" />

          {/* Interactive Category Menu Filter */}
          <div className="h-menu-filter-bar" role="tablist" aria-label="Service categories">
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
                  className={`h-menu-filter__btn ${active ? 'h-menu-filter__btn--active' : ''}`}
                >
                  {active && (
                    <motion.span
                      layoutId="h-menu-filter-pill"
                      className="h-menu-filter__bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>

          {/* Menu Grid */}
          <div className="h-menu-grid" role="list">
            {visibleServices.map((service) => {
              const meta = COURSE_META[service.id] || COURSE_META['01'];
              const isOpen = openId === service.id;
              const isFeatured = meta.span === 'featured' && activeFilter === 'all';
              const IconComponent = meta.Icon;

              return (
                <motion.div
                  key={service.id}
                  layout="position"
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-dish h-dish--${meta.theme} h-dish--span-${activeFilter === 'all' ? meta.span : 'single'} ${isOpen ? 'h-dish--open' : ''}`}
                  role="listitem"
                >
                  <button
                    type="button"
                    className="h-dish__trigger"
                    onClick={() => toggle(service.id)}
                    aria-expanded={isOpen}
                    aria-controls={`h-dish-panel-${service.id}`}
                    id={`service-btn-${service.id}`}
                  >
                    {/* Menu Row Header with Dotted Leader */}
                    <div className="h-dish__top">
                      <div className="h-dish__course-wrap">
                        <span className="h-dish__icon" aria-hidden="true">
                          <IconComponent size={17} />
                        </span>
                        <span className="h-dish__course-label">{meta.course}</span>
                        {meta.featuredTag && (
                          <span className="h-dish__sig-badge">{meta.featuredTag}</span>
                        )}
                      </div>

                      <span className="h-dish__leader" aria-hidden="true" />

                      <div className="h-dish__right-head">
                        <span className="h-dish__category">{meta.category}</span>
                        <span className="h-dish__toggle" aria-hidden="true">
                          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                        </span>
                      </div>
                    </div>

                    {/* Dish Title & Tagline */}
                    <div className="h-dish__heading-block">
                      <span className="h-dish__index" aria-hidden="true">{service.id}</span>
                      <div className="h-dish__titles">
                        <h3 className="h-dish__title">{service.title}</h3>
                        <p className="h-dish__tagline">{service.tagline}</p>
                      </div>
                    </div>
                  </button>

                  {/* Interactive Tasting Details Panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`h-dish-panel-${service.id}`}
                        role="region"
                        aria-labelledby={`service-btn-${service.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="h-dish__panel"
                      >
                        <div className={`h-dish__body ${isFeatured ? 'h-dish__body--featured' : ''}`}>
                          <div className="h-dish__desc-col">
                            <span className="h-dish__notes-label">Overview</span>
                            <p className="h-dish__description">{service.description}</p>
                          </div>

                          <div className="h-dish__deliv-col">
                            <span className="h-dish__notes-label">Included Pairing</span>
                            <ul className="h-dish__deliverables" aria-label="Deliverables">
                              {service.deliverables.map((item) => (
                                <li key={item} className="h-dish__deliverable">
                                  <span className="h-dish__bullet" aria-hidden="true">
                                    <Check size={13} strokeWidth={2.5} />
                                  </span>
                                  <span>{item}</span>
                                </li>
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
        </div>
      </div>
    </section>
  );
}
