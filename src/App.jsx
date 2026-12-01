import { useState, useEffect } from 'react';
import { MotionConfig, LayoutGroup, AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import ExperiencePullRope from './components/ExperiencePullRope';
import Footer from './components/Footer';
import LegalPage from './components/LegalPage';
import { DiningFooter } from './experiences/dining/DiningContactFooter';
import {
  EXPERIENCES,
  EXPERIENCE_MAP,
  DEFAULT_EXPERIENCE_ID,
  getInitialExperience,
  normalizeExperienceId,
  persistExperience,
} from './experiences/registry';
import './experiences/dining/dining.css';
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
    } else if (experience === 'dining') {
      document.title = 'stick_dev | Dining Experience';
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
    const url = new URL(window.location.href);
    if (url.searchParams.has('exp') || url.searchParams.has('experience')) {
      url.searchParams.delete('exp');
      url.searchParams.delete('experience');
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }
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
        />

        <ExperiencePullRope
          experience={experience}
          experiences={EXPERIENCES}
          onSwitch={handleSwitchExperience}
        />

        <main id="main-content">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${route}-${experience}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {isLegalRoute ? (
                <>
                  <LegalPage
                    type={route === '/privacy' ? 'privacy' : 'terms'}
                    onNavigate={navigate}
                    experience={experience}
                  />
                  {experience === 'dining' ? (
                    <div className="exp-dining">
                      <DiningFooter onNavigate={navigate} />
                    </div>
                  ) : (
                    <Footer onNavigate={navigate} />
                  )}
                </>
              ) : (
                <ActiveExperience onNavigate={navigate} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </LayoutGroup>
    </MotionConfig>
  );
}
