import { Suspense, lazy, useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useReducedMotion } from 'motion/react';
import { EXPERIENCES } from '../experiences/registry';
import './ExperiencePullRope.css';

const Lanyard = lazy(() => import('./Lanyard'));

const TRANSITION_LOCK_MS = 460;
const PULL_THRESHOLD_PX = 38;

function getLanyardStageConfig(viewportWidth) {
  if (viewportWidth <= 420) {
    const stageW = Math.min(360, viewportWidth);
    return {
      anchor: 1 - 42 / stageW,
      size: 0.158,
      strapLength: 0.25,
      safeGutterPx: 52,
    };
  }
  if (viewportWidth <= 768) {
    const stageW = Math.min(420, viewportWidth);
    return {
      anchor: 1 - 44 / stageW,
      size: 0.168,
      strapLength: 0.24,
      safeGutterPx: 54,
    };
  }
  if (viewportWidth <= 1290) {
    const stageW = Math.min(560, viewportWidth);
    return {
      anchor: 1 - 44 / stageW,
      size: 0.163,
      strapLength: 0.26,
      safeGutterPx: 66,
    };
  }
  const stageW = Math.min(680, viewportWidth);
  return {
    anchor: 1 - 78 / stageW,
    size: 0.2,
    strapLength: 0.2,
    safeGutterPx: 122,
  };
}

export default function ExperiencePullRope({
  experience = 'studio',
  experiences = EXPERIENCES,
  onSwitch,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [lanyardReady, setLanyardReady] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [stageConfig, setStageConfig] = useState(() =>
    typeof window !== 'undefined'
      ? getLanyardStageConfig(window.innerWidth)
      : getLanyardStageConfig(1440)
  );

  const stageRef = useRef(null);
  const lockTimerRef = useRef(null);
  const isLockedRef = useRef(false);

  const currentIndex = Math.max(
    0,
    experiences.findIndex((item) => item.id === experience)
  );
  const currentExp = experiences[currentIndex] || experiences[0];
  const nextExp = experiences[(currentIndex + 1) % experiences.length] || currentExp;

  useEffect(() => {
    // Defer async Three.js Lanyard hydration until after initial Hero & Navbar paint
    const rafId = requestAnimationFrame(() => {
      setLanyardReady(true);
    });
    const handleResize = () => {
      setStageConfig(getLanyardStageConfig(window.innerWidth));
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      if (lockTimerRef.current) {
        clearTimeout(lockTimerRef.current);
      }
    };
  }, []);

  const handleSwitchActivate = useCallback(() => {
    if (!onSwitch || !nextExp || isLockedRef.current) return;
    isLockedRef.current = true;
    setIsLocked(true);
    onSwitch(nextExp.id);
    if (lockTimerRef.current) {
      clearTimeout(lockTimerRef.current);
    }
    lockTimerRef.current = setTimeout(() => {
      isLockedRef.current = false;
      setIsLocked(false);
    }, TRANSITION_LOCK_MS);
  }, [nextExp, onSwitch]);

  // Toggle CSS classes imperatively so pointer dragging triggers zero React re-renders
  const handleDragStateChange = useCallback(({ isDragging, thresholdReached }) => {
    const el = stageRef.current;
    if (!el) return;
    el.classList.toggle('pull-rope--dragging', Boolean(isDragging));
    el.classList.toggle('pull-rope--ready', Boolean(thresholdReached));
  }, []);

  const dataAttributes = useMemo(
    () => ({
      'data-next-experience': nextExp.id,
      'data-current-experience': currentExp.id,
      'data-threshold-px': PULL_THRESHOLD_PX,
    }),
    [nextExp.id, currentExp.id]
  );

  const ariaLabel = `Switch to ${nextExp.name} experience by pulling or clicking the Stick.dev lanyard badge. Currently viewing ${currentExp.name}.`;
  const isDining = experience === 'dining';

  return (
    <div
      ref={stageRef}
      className={`pull-rope ${isDining ? 'pull-rope--dining' : 'pull-rope--studio'}`}
    >
      {lanyardReady ? (
        <Suspense fallback={null}>
          <Lanyard
            frontImage="/stick-mascot-hero.jpg"
            backImage="/stick-mascot-hero.jpg"
            cardArtwork="stickdev"
            cardColor="#141B25"
            orientation="portrait"
            finish="glossy"
            cornerRadius={0.3}
            size={stageConfig.size}
            anchor={stageConfig.anchor}
            strapLength={stageConfig.strapLength}
            strapColor="#111111"
            strapWidth={0.65}
            metal="silver"
            gravity={1}
            damping={0.5}
            elasticity={0.5}
            breeze={0.5}
            interactive
            intro={!prefersReducedMotion}
            reducedMotionOverride={Boolean(prefersReducedMotion)}
            pullThresholdPx={PULL_THRESHOLD_PX}
            safeGutterPx={stageConfig.safeGutterPx}
            isLocked={isLocked}
            onDragStateChange={handleDragStateChange}
            onSwitchActivate={handleSwitchActivate}
            ariaLabel={ariaLabel}
            dataAttributes={dataAttributes}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
