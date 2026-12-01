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
import './WhyUs.css';

const differentiators = [
  {
    index: '01',
    title: 'Personalised from the start.',
    body: 'Every project begins with understanding your business, your customers, and what you actually need to increase profit and growth. The result is software that fits, not something generic that could belong to anyone.',
    iconKey: 'target',
    tone: 'dark',
    accent: 'blue',
    colSpanDesktop: 2,
  },
  {
    index: '02',
    title: 'Direct, responsive communication.',
    body: 'You will always know who you are talking to and where your project stands. We respond promptly, keep you informed at each stage, and never leave you guessing about progress or timelines.',
    iconKey: 'message',
    tone: 'light',
    accent: 'coral',
    colSpanDesktop: 1,
  },
  {
    index: '03',
    title: 'Clean, maintainable engineering.',
    body: 'We build cleanly from the ground up without bloated site builders or unnecessary third-party add-ons. Every solution is structured to be reliable, easy to maintain, and fully yours to own.',
    iconKey: 'code',
    tone: 'light',
    accent: 'mint',
    colSpanDesktop: 1,
  },
  {
    index: '04',
    title: 'Responsive and mobile-first.',
    body: 'More than half of web traffic comes from mobile devices. Every website and product we build is designed to work properly across phones, tablets, laptops, and desktops, not simply scaled down from a desktop layout.',
    iconKey: 'smartphone',
    tone: 'tinted',
    accent: 'pink',
    colSpanDesktop: 1,
  },
  {
    index: '05',
    title: 'Performance considered throughout.',
    body: 'We build with performance in mind from the first line of code: optimised assets, minimal overhead, and fast load times.',
    iconKey: 'zap',
    tone: 'tinted',
    accent: 'amber',
    colSpanDesktop: 1,
  },
  {
    index: '06',
    title: 'Delivery you can rely on.',
    body: 'We work to agreed timelines, communicate clearly about scope, and do not overpromise. If something changes, we tell you early.',
    iconKey: 'calendar',
    tone: 'dark',
    accent: 'amber',
    colSpanDesktop: 2,
  },
  {
    index: '07',
    title: 'Contract-based clarity.',
    body: 'We work closely with your business to define requirements upfront and put a clear written agreement in place so expectations, deliverables, and terms stay transparent with no disputes later.',
    iconKey: 'fileCheck',
    tone: 'light',
    accent: 'lavender',
    colSpanDesktop: 2,
  },
  {
    index: '08',
    title: 'Affordable, driven, and invested in your results.',
    body: 'As an early-stage agency building our reputation, every client outcome matters to us. We keep pricing accessible for growing businesses and commit 100% effort to earning your trust through real results.',
    iconKey: 'trendingUp',
    tone: 'dark',
    accent: 'mint',
    colSpanDesktop: 2,
  },
];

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
            <p className="eyebrow eyebrow--mint">Why stick_dev</p>
            <h2
              className="section-heading why-us__heading"
              id="whyus-heading"
            >
              How we work<br />differently.
            </h2>
          </div>
          <p className="why-us__subtext">
            There are plenty of agencies, freelancers, and website builders available.
            Here is what shapes how we approach our work.
          </p>
        </div>

        {/* Full-Width 4-Column Bento Grid */}
        <div className="why-us__bento" role="list">
          {differentiators.map((item) => {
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
