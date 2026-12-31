import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { usePortfolioStore } from '@/store/usePortfolioStore';

const SAMPLE_WINDOW_SECONDS = 2.0;
const LOW_FPS_THRESHOLD = 28;

/**
 * Monitors rolling frame times inside the R3F loop and steps down
 * quality preset automatically if sustained FPS drops on lower-end GPUs.
 */
export function PerformanceGovernor() {
  const frameCountRef = useRef(0);
  const elapsedRef = useRef(0);
  const lowStreakRef = useRef(0);

  useEffect(() => {
    frameCountRef.current = 0;
    elapsedRef.current = 0;
    lowStreakRef.current = 0;
  }, []);

  useFrame((_, delta) => {
    const { isLoaded, isPaused, autoQuality, qualityPreset, setQualityPreset } =
      usePortfolioStore.getState();

    if (!isLoaded || isPaused || !autoQuality || qualityPreset === 'low') {
      return;
    }

    if (delta > 0.25) return;

    frameCountRef.current += 1;
    elapsedRef.current += delta;

    if (elapsedRef.current < SAMPLE_WINDOW_SECONDS) return;

    const avgFps = frameCountRef.current / elapsedRef.current;
    frameCountRef.current = 0;
    elapsedRef.current = 0;

    if (avgFps < LOW_FPS_THRESHOLD) {
      lowStreakRef.current += 1;
      if (lowStreakRef.current >= 2) {
        lowStreakRef.current = 0;
        setQualityPreset(qualityPreset === 'high' ? 'medium' : 'low');
      }
    } else {
      lowStreakRef.current = 0;
    }
  });

  return null;
}
