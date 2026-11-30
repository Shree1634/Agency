import { useState, useEffect } from 'react';
import Navbar    from './components/Navbar';
import Hero      from './components/Hero';
import Services  from './components/Services';
import WhyUs     from './components/WhyUs';
import Process   from './components/Process';
import About     from './components/About';
import Contact   from './components/Contact';
import Footer    from './components/Footer';
import LegalPage from './components/LegalPage';
import './App.css';

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/privacy' || clean === '/terms') return clean;
  return '/';
}

export default function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route === '/privacy') {
      document.title = 'Privacy Policy | stick_dev';
    } else if (route === '/terms') {
      document.title = 'Terms & Conditions | stick_dev';
    } else {
      document.title = 'stick_dev | Software as a Service for Business Growth';
    }
  }, [route]);

  const navigate = (to) => {
    const next = normalizePath(to);
    if (next !== route) {
      window.history.pushState({}, '', next);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar route={route} onNavigate={navigate} />
      <main id="main-content">
        {route === '/privacy' ? (
          <LegalPage type="privacy" onNavigate={navigate} />
        ) : route === '/terms' ? (
          <LegalPage type="terms" onNavigate={navigate} />
        ) : (
          <>
            <Hero />
            <div className="section-rule" aria-hidden="true" />
            <Services />
            <div className="section-rule" aria-hidden="true" />
            <WhyUs />
            <div className="section-rule" aria-hidden="true" />
            <Process />
            <About />
            <Contact />
          </>
        )}
      </main>
      <Footer onNavigate={navigate} />
    </>
  );
}
