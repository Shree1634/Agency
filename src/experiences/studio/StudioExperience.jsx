import Hero from '../../components/Hero';
import Services from '../../components/Services';
import WhyUs from '../../components/WhyUs';
import Process from '../../components/Process';
import Portfolio from '../../components/Portfolio';
import About from '../../components/About';
import Contact from '../../components/Contact';
import Footer from '../../components/Footer';

export default function StudioExperience({ onNavigate }) {
  return (
    <div className="exp-studio">
      <Hero />
      <div className="section-rule" aria-hidden="true" />
      <Services />
      <div className="section-rule" aria-hidden="true" />
      <WhyUs />
      <div className="section-rule" aria-hidden="true" />
      <Process />
      <div className="section-rule" aria-hidden="true" />
      <Portfolio />
      <About />
      <Contact />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
