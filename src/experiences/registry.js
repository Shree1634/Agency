import StudioExperience from './studio/StudioExperience.jsx';
import DiningExperience from './dining/DiningExperience.jsx';

export const DEFAULT_EXPERIENCE_ID = 'studio';
export const EXPERIENCE_STORAGE_KEY = 'stick_dev_experience';

/**
 * Legacy identifier aliases preserved so saved LocalStorage entries
 * and shared URLs using ?exp=hospitality resolve cleanly to canonical 'dining'.
 */
export const EXPERIENCE_ALIASES = {
  hospitality: 'dining',
};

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
    id: 'dining',
    number: '02',
    name: 'Dining',
    shortLabel: 'Dining',
    tagline: 'Editorial restaurant & café craft',
    Component: DiningExperience,
  },
];

export const EXPERIENCE_MAP = Object.fromEntries(
  EXPERIENCES.map((exp) => [exp.id, exp])
);

export function resolveExperienceAlias(candidate) {
  if (typeof candidate !== 'string') return null;
  const cleaned = candidate.trim().toLowerCase();
  if (!cleaned) return null;
  if (EXPERIENCE_ALIASES[cleaned]) return EXPERIENCE_ALIASES[cleaned];
  if (EXPERIENCE_MAP[cleaned]) return cleaned;
  return null;
}

export function normalizeExperienceId(candidate) {
  return resolveExperienceAlias(candidate) || DEFAULT_EXPERIENCE_ID;
}

export function getInitialExperience() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('exp') || params.get('experience');
    const resolvedQuery = resolveExperienceAlias(fromQuery);
    if (resolvedQuery) {
      persistExperience(resolvedQuery);
      return resolvedQuery;
    }

    const stored = window.localStorage.getItem(EXPERIENCE_STORAGE_KEY);
    const resolvedStored = resolveExperienceAlias(stored);
    if (resolvedStored) {
      // Safely migrate legacy stored aliases (e.g. 'hospitality' -> 'dining')
      if (stored !== resolvedStored) {
        persistExperience(resolvedStored);
      }
      return resolvedStored;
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
