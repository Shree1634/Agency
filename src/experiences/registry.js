import { lazy } from 'react';

const StudioExperience = lazy(() => import('./studio/StudioExperience.jsx'));
const HospitalityExperience = lazy(() => import('./hospitality/HospitalityExperience.jsx'));

export const DEFAULT_EXPERIENCE_ID = 'studio';
export const EXPERIENCE_STORAGE_KEY = 'stick_dev_experience';

/**
 * Declarative registry of visual experiences.
 * Adding a new industry experience requires registering one entry here
 * without altering the core application router or shared data layer.
 */
export const EXPERIENCES = [
  {
    id: 'studio',
    number: '01',
    name: 'Studio',
    shortLabel: 'Studio',
    tagline: 'Creative-tech product design studio',
    Component: StudioExperience,
  },
  {
    id: 'hospitality',
    number: '02',
    name: 'Hospitality',
    shortLabel: 'Hospitality',
    tagline: 'Editorial café & restaurant craft',
    Component: HospitalityExperience,
  },
];

export const EXPERIENCE_MAP = Object.fromEntries(
  EXPERIENCES.map((exp) => [exp.id, exp])
);

export function normalizeExperienceId(candidate) {
  if (candidate && EXPERIENCE_MAP[candidate]) {
    return candidate;
  }
  return DEFAULT_EXPERIENCE_ID;
}

export function getInitialExperience() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('exp') || params.get('experience');
    if (fromQuery && EXPERIENCE_MAP[fromQuery]) {
      return fromQuery;
    }
    const stored = window.localStorage.getItem(EXPERIENCE_STORAGE_KEY);
    if (stored && EXPERIENCE_MAP[stored]) {
      return stored;
    }
  } catch {
    // Storage/query unavailable
  }
  return DEFAULT_EXPERIENCE_ID;
}

export function persistExperience(id) {
  try {
    window.localStorage.setItem(EXPERIENCE_STORAGE_KEY, normalizeExperienceId(id));
  } catch {
    // Ignore storage quota or private mode failures
  }
}
