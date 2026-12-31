import { Suspense, lazy, useEffect } from 'react';
import {
  useDeviceClass,
  useInteractionKeys,
  usePrefersReducedMotion,
  useWebGLSupport,
} from '@/hooks';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { ambientMusic } from '@/utils/ambientMusic';
import { bikeEngineAudio } from '@/utils/bikeAudio';
import { ErrorBoundary } from './ErrorBoundary';
import { DestinationPanelHost } from './panels';
import { BikeDashboard } from './ui/BikeDashboard';
import { DestinationBanner } from './ui/DestinationBanner';
import { InteractionPrompt } from './ui/InteractionPrompt';
import { LoadingScreen } from './ui/LoadingScreen';
import { PortfolioHud } from './ui/PortfolioHud';
import { TouchControls } from './ui/TouchControls';

const PortfolioCanvas = lazy(() =>
  import('@/scene/PortfolioCanvas').then((mod) => ({
    default: mod.PortfolioCanvas,
  })),
);

function SceneLoadingFallback() {
  return (
    <div className="flex h-[100dvh] w-screen flex-col items-center justify-center bg-zinc-950 text-zinc-200">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-zinc-700 border-t-orange-500" />
      <p className="mt-4 font-mono text-sm font-medium text-zinc-300">
        Loading 3D Portfolio World...
      </p>
    </div>
  );
}

export function World3DExperience() {
  useInteractionKeys();

  const webgl = useWebGLSupport();
  const deviceClass = useDeviceClass();
  const prefersReducedMotion = usePrefersReducedMotion();

  const setMode = usePortfolioStore((state) => state.setMode);
  const setQualityPreset = usePortfolioStore((state) => state.setQualityPreset);
  const updateCameraConfig = usePortfolioStore(
    (state) => state.updateCameraConfig,
  );

  // Lock body scroll while inside the full-viewport 3D canvas
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Sync procedural travel music & bike engine audio with 3D world state
  useEffect(() => {
    ambientMusic.sync();
    bikeEngineAudio.sync();

    const unsubscribe = usePortfolioStore.subscribe((state, prevState) => {
      if (
        state.mode !== prevState.mode ||
        state.isSoundEnabled !== prevState.isSoundEnabled ||
        state.isMusicEnabled !== prevState.isMusicEnabled ||
        state.musicStyle !== prevState.musicStyle ||
        state.musicVolume !== prevState.musicVolume ||
        state.isPaused !== prevState.isPaused ||
        state.isPanelOpen !== prevState.isPanelOpen ||
        state.atmosphereMood !== prevState.atmosphereMood ||
        state.locomotionState !== prevState.locomotionState ||
        state.journeyProgress !== prevState.journeyProgress ||
        state.currentDestinationId !== prevState.currentDestinationId
      ) {
        ambientMusic.sync();
      }

      if (
        state.mode !== prevState.mode ||
        state.isSoundEnabled !== prevState.isSoundEnabled ||
        state.isEngineAudioEnabled !== prevState.isEngineAudioEnabled ||
        state.isMountedOnBike !== prevState.isMountedOnBike ||
        state.rideMode !== prevState.rideMode ||
        state.isPaused !== prevState.isPaused ||
        state.isPanelOpen !== prevState.isPanelOpen
      ) {
        bikeEngineAudio.sync();
      }
    });

    const handleVisibilityChange = () => {
      ambientMusic.sync();
      bikeEngineAudio.sync();
    };

    const handleFirstGesture = () => {
      ambientMusic.unlock();
      bikeEngineAudio.sync();
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pointerdown', handleFirstGesture, {
      passive: true,
    });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      unsubscribe();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      ambientMusic.stop();
      bikeEngineAudio.stop();
    };
  }, []);

  useEffect(() => {
    if (!webgl.supported) {
      setMode('2d');
    }
  }, [webgl.supported, setMode]);

  useEffect(() => {
    if (deviceClass === 'mobile') {
      setQualityPreset('low');
      updateCameraConfig({ distance: 12.0, height: 5.8 });
    } else if (deviceClass === 'tablet') {
      setQualityPreset('medium');
      updateCameraConfig({ distance: 11.0, height: 5.3 });
    } else {
      updateCameraConfig({ distance: 9.5, height: 4.8 });
    }

    if (prefersReducedMotion) {
      setQualityPreset('low');
    }
  }, [deviceClass, prefersReducedMotion, setQualityPreset, updateCameraConfig]);

  if (!webgl.supported) {
    return null;
  }

  return (
    <ErrorBoundary onFallbackToClassic={() => setMode('2d')}>
      <main className="relative h-[100dvh] w-screen overflow-hidden bg-zinc-950">
        <Suspense fallback={<SceneLoadingFallback />}>
          <PortfolioCanvas />
        </Suspense>
        <PortfolioHud />
        <DestinationBanner />
        <InteractionPrompt />
        <TouchControls />
        <BikeDashboard />
        <DestinationPanelHost />
        <LoadingScreen />
      </main>
    </ErrorBoundary>
  );
}

export default World3DExperience;
