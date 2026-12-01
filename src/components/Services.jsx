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
import { services } from '../data/services';
import './Services.css';

const SERVICE_ICONS = {
  '01': Globe,
  '02': Layers,
  '03': TrendingUp,
  '04': RefreshCw,
  '05': ShieldCheck,
};

const SERVICE_THEMES = {
  '01': 'blue',
  '02': 'coral',
  '03': 'amber',
  '04': 'mint',
  '05': 'lavender',
};

export default function Services() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <section id="services" className="section services canvas-white" aria-labelledby="services-heading">
      <div className="container services__container">
        {/* Header */}
        <div className="services__header">
          <div className="services__header-left">
            <p className="eyebrow eyebrow--blue">What We Do</p>
            <h2 className="section-heading services__heading" id="services-heading">
              Services designed<br />to move your business forward.
            </h2>
          </div>
          <p className="services__intro">
            Every service we offer is built to promote business growth and improve
            your business's online presence.
          </p>
        </div>

        {/* Services Studio Accordion Grid */}
        <div className="services__grid" role="list">
          {services.map((service, index) => {
            const isOpen = openId === service.id;
            const isFeatured = index === 0;
            const IconComponent = SERVICE_ICONS[service.id] || Globe;
            const theme = SERVICE_THEMES[service.id] || 'blue';

            return (
              <div
                key={service.id}
                className={`service-item service-item--${theme} ${isFeatured ? 'service-item--featured' : ''} ${isOpen ? 'service-item--open' : ''}`}
                role="listitem"
              >
                <button
                  className="service-item__header"
                  onClick={() => toggle(service.id)}
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.id}`}
                  id={`service-btn-${service.id}`}
                >
                  <div className="service-item__top-row">
                    <div className="service-item__badge-group">
                      <span className="service-item__icon-badge" aria-hidden="true">
                        <IconComponent size={18} />
                      </span>
                      <span className="service-item__number" aria-hidden="true">
                        {service.id}
                      </span>
                    </div>
                    <span className="service-item__toggle" aria-hidden="true">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </div>

                  <div className="service-item__titles">
                    <h3 className="service-item__title">{service.title}</h3>
                    <p className="service-item__tagline">{service.tagline}</p>
                  </div>
                </button>

                <div
                  id={`service-panel-${service.id}`}
                  role="region"
                  aria-labelledby={`service-btn-${service.id}`}
                  className={`service-item__panel ${isOpen ? 'service-item__panel--open' : ''}`}
                >
                  <div className={`service-item__body ${isFeatured ? 'service-item__body--featured' : ''}`}>
                    <p className="service-item__description">{service.description}</p>
                    <ul className="service-item__deliverables" aria-label="Deliverables">
                      {service.deliverables.map((item) => (
                        <li key={item} className="service-item__deliverable">
                          <span className="service-item__bullet" aria-hidden="true">
                            <Check size={14} strokeWidth={2.5} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
