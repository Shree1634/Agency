export const DINING_EASE = [0.22, 1, 0.36, 1];

export const DINING_SPRING = {
  type: 'spring',
  stiffness: 360,
  damping: 28,
  mass: 0.9,
};

export const DINING_GENTLE_SPRING = {
  type: 'spring',
  stiffness: 220,
  damping: 26,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14,
};

/* Hero entrance choreography (renders crisply on load without locking out content) */
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: DINING_EASE },
  },
};

/* Content stays visible (opacity: 1) while gently settling into place on scroll */
export const sectionReveal = {
  initial: { y: 12 },
  whileInView: {
    y: 0,
    transition: { duration: 0.44, ease: DINING_EASE },
  },
  viewport: VIEWPORT_ONCE,
};

export const softScale = {
  initial: { scale: 0.985, y: 8 },
  whileInView: {
    scale: 1,
    y: 0,
    transition: { duration: 0.42, ease: DINING_EASE },
  },
  viewport: VIEWPORT_ONCE,
};

export const imageReveal = {
  initial: { clipPath: 'inset(3% 0% 0% 0% round 10px)', scale: 1.04 },
  whileInView: {
    clipPath: 'inset(0% 0% 0% 0% round 10px)',
    scale: 1,
    transition: { duration: 0.56, ease: DINING_EASE },
  },
  viewport: VIEWPORT_ONCE,
};

/* Directional horizontal slide for interactive tabs / spotlight stages */
export const editorialSlide = {
  enter: (direction = 1) => ({
    opacity: 0,
    x: direction * 20,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.26, ease: DINING_EASE },
  },
  exit: (direction = 1) => ({
    opacity: 0,
    x: direction * -20,
    transition: { duration: 0.2, ease: DINING_EASE },
  }),
};

/* Smooth height & opacity accordion expansion for menu courses */
export const menuExpand = {
  initial: { opacity: 0, height: 0 },
  animate: {
    opacity: 1,
    height: 'auto',
    transition: { duration: 0.3, ease: DINING_EASE },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.22, ease: DINING_EASE },
  },
};
