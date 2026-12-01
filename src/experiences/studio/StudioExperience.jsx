import Hero from '../../components/Hero';
import Services from '../../components/Services';
import WhyUs from '../../components/WhyUs';
import Process from '../../components/Process';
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
      <About />
      <Contact />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
