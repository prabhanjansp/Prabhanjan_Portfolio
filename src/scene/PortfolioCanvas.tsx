import { useProgress } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useState } from 'react';
import * as THREE from 'three';
import { CameraFollowController } from '@/scene/camera';
import { CharacterController } from '@/scene/character';
import { DestinationsWorld } from '@/scene/destinations';
import { WorldEffects } from '@/scene/effects';
import { WorldEnvironment } from '@/scene/environment';
import { InteractionController } from '@/scene/interaction';
import { PerformanceGovernor } from '@/scene/performance/PerformanceGovernor';
import { configureDracoDecoder } from '@/scene/utils/resourceUtils';
import { WorldConstruction } from '@/scene/world';
import { usePortfolioStore } from '@/store/usePortfolioStore';

configureDracoDecoder();

function SceneProgressSync() {
  const { progress } = useProgress();
  const setLoadingProgress = usePortfolioStore(
    (state) => state.setLoadingProgress,
  );

  useEffect(() => {
    if (progress > 0) {
      setLoadingProgress(progress);
    }
  }, [progress, setLoadingProgress]);

  return null;
}

export function PortfolioCanvas() {
  const qualitySettings = usePortfolioStore((state) => state.qualitySettings);
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const markLoaded = usePortfolioStore((state) => state.markLoaded);
  const setMode = usePortfolioStore((state) => state.setMode);

  const [contextLost, setContextLost] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(
    null,
  );

  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      setCanvasElement(gl.domElement);
      markLoaded();
    },
    [markLoaded],
  );

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  useEffect(() => {
    if (!canvasElement) return undefined;

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };

    const handleContextRestored = () => {
      setContextLost(false);
    };

    canvasElement.addEventListener('webglcontextlost', handleContextLost);
    canvasElement.addEventListener('webglcontextrestored', handleContextRestored);

    return () => {
      canvasElement.removeEventListener('webglcontextlost', handleContextLost);
      canvasElement.removeEventListener(
        'webglcontextrestored',
        handleContextRestored,
      );
    };
  }, [canvasElement]);

  if (contextLost) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-zinc-950 p-6 text-center">
        <div className="max-w-md rounded-2xl border border-orange-500/30 bg-zinc-900/95 p-6 shadow-2xl">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-orange-400">
            {'// webgl context'}
          </p>
          <h2 className="mt-2 text-lg font-bold text-white">
            WebGL Context Paused
          </h2>
          <p className="mt-2 text-sm text-zinc-300">
            Your browser temporarily reclaimed GPU resources. Reload the 3D world or return to the classic portfolio view.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setContextLost(false)}
              className="rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-4 py-2 font-mono text-xs font-semibold text-white shadow-lg shadow-orange-500/25 hover:opacity-95"
            >
              Reload 3D Canvas
            </button>
            <button
              type="button"
              onClick={() => setMode('2d')}
              className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2 font-mono text-xs font-semibold text-zinc-200 hover:border-orange-500/50 hover:text-white"
            >
              Classic 2D View
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Canvas
      className="h-full w-full touch-none"
      frameloop={isPaused || isTabHidden ? 'demand' : 'always'}
      dpr={qualitySettings.dpr}
      shadows={qualitySettings.shadowsEnabled ? 'soft' : false}
      camera={{
        fov: 50,
        near: 0.2,
        far: 640,
        position: [0, 7.5, 63],
      }}
      gl={{
        antialias: qualitySettings.antialias,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={handleCreated}
    >
      <Suspense fallback={null}>
        <SceneProgressSync />
        <PerformanceGovernor />
        <WorldEnvironment />
        <WorldConstruction />
        <DestinationsWorld />
        <WorldEffects />
        <CharacterController />
        <InteractionController />
        <CameraFollowController />
      </Suspense>
    </Canvas>
  );
}
