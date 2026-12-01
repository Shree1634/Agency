import { useState, useEffect, Suspense } from 'react';
import { MotionConfig, LayoutGroup, AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LegalPage from './components/LegalPage';
import { HospitalityFooter } from './experiences/hospitality/HospitalityContactFooter';
import {
  EXPERIENCE_MAP,
  DEFAULT_EXPERIENCE_ID,
  getInitialExperience,
  normalizeExperienceId,
  persistExperience,
} from './experiences/registry';
import './experiences/hospitality/hospitality.css';
import './App.css';

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/privacy' || clean === '/terms') return clean;
  return '/';
}

export default function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));
  const [experience, setExperience] = useState(() => getInitialExperience());

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.experience = experience;
  }, [experience]);

  useEffect(() => {
    if (route === '/privacy') {
      document.title = 'Privacy Policy | stick_dev';
    } else if (route === '/terms') {
      document.title = 'Terms & Conditions | stick_dev';
    } else if (experience === 'hospitality') {
      document.title = 'stick_dev | Hospitality Experience';
    } else {
      document.title = 'stick_dev | Software as a Service for Business Growth';
    }
  }, [route, experience]);

  const navigate = (to) => {
    const next = normalizePath(to);
    if (next !== route) {
      window.history.pushState({}, '', next);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleSwitchExperience = (nextExpId) => {
    const valid = normalizeExperienceId(nextExpId);
    if (valid === experience) return;
    setExperience(valid);
    persistExperience(valid);
    if (window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeEntry = EXPERIENCE_MAP[experience] || EXPERIENCE_MAP[DEFAULT_EXPERIENCE_ID];
  const ActiveExperience = activeEntry.Component;
  const isLegalRoute = route === '/privacy' || route === '/terms';

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar
          route={route}
          onNavigate={navigate}
          experience={experience}
          onSwitchExperience={handleSwitchExperience}
        />

        <main id="main-content">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${route}-${experience}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {isLegalRoute ? (
                <>
                  <LegalPage
                    type={route === '/privacy' ? 'privacy' : 'terms'}
                    onNavigate={navigate}
                    experience={experience}
                  />
                  {experience === 'hospitality' ? (
                    <div className="exp-hospitality">
                      <HospitalityFooter onNavigate={navigate} />
                    </div>
                  ) : (
                    <Footer onNavigate={navigate} />
                  )}
                </>
              ) : (
                <Suspense
                  fallback={
                    <div
                      style={{
                        minHeight: '100vh',
                        backgroundColor:
                          experience === 'hospitality' ? '#F8F3E9' : '#F8F5EF',
                      }}
                    />
                  }
                >
                  <ActiveExperience onNavigate={navigate} />
                </Suspense>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </LayoutGroup>
    </MotionConfig>
  );
}
