import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Compass,
  Download,
  LayoutGrid,
  MapPin,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sun,
  Sunset,
  Music,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  DEFAULT_CAMERA_CONFIG,
  DESTINATIONS,
  DESTINATION_MAP,
  DEVELOPER_PROFILE,
} from '@/data/world';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import type { MusicStyle, QualityPreset } from '@/types';
import { soundEffects } from '@/utils/sound';
import { useShouldShowTouchControls } from '@/hooks';
import {
  ambientMusic,
  getJourneyMusicStageInfo,
} from '@/utils/ambientMusic';

const QUALITY_OPTIONS: QualityPreset[] = ['low', 'medium', 'high'];
const TOUCH_PREF_OPTIONS: Array<'auto' | 'on' | 'off'> = ['auto', 'on', 'off'];
const MUSIC_STYLE_OPTIONS: Array<{ id: MusicStyle; label: string }> = [
  { id: 'rock', label: 'Journey Rock' },
  { id: 'ambient', label: 'Ambient Synth' },
];

export function PortfolioHud() {
  const showTouch = useShouldShowTouchControls();
  const [showQuickNav, setShowQuickNav] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const {
    isPaused,
    isSoundEnabled,
    isMusicEnabled,
    musicStyle,
    musicVolume,
    isFullscreen,
    atmosphereMood,
    touchControlsPreference,
    autoQuality,
    qualityPreset,
    currentDestinationId,
    visitedDestinations,
    journeyProgress,
    cameraConfig,
    togglePause,
    toggleSound,
    toggleMusic,
    setMusicStyle,
    setMusicVolume,
    setFullscreen,
    setAtmosphereMood,
    setTouchControlsPreference,
    setAutoQuality,
    setQualityPreset,
    updateCameraConfig,
    jumpToDestination,
    openPanel,
    setMode,
  } = usePortfolioStore();

  const currentDest = DESTINATION_MAP[currentDestinationId];
  const stageInfo = getJourneyMusicStageInfo(
    journeyProgress,
    currentDestinationId,
    musicStyle,
  );

  const handleToggleTravelMusic = () => {
    ambientMusic.unlock();
    if (!isSoundEnabled) {
      toggleSound();
      if (!isMusicEnabled) {
        toggleMusic();
      }
      return;
    }
    toggleMusic();
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [setFullscreen]);

  const handleToggleFullscreen = async () => {
    soundEffects.click();
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted environments
    }
  };

  const handleExitToClassic = () => {
    soundEffects.click();
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    }
    setMode('2d');
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between p-2.5 sm:p-5">
      <div className="flex flex-col gap-2">
        {/* Minimal Top Navigation Bar */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-wrap items-center justify-between gap-2"
        >
          {/* Identity + Current Destination & Progress */}
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-zinc-700/80 bg-zinc-950/85 px-3 py-2 shadow-xl backdrop-blur-md sm:gap-3 sm:px-3.5 sm:py-2.5">
            <button
              type="button"
              onClick={() => {
                soundEffects.click();
                openPanel('welcome');
              }}
              className="text-left transition hover:opacity-90"
            >
              <div className="flex items-center gap-1 font-mono text-xs font-bold text-white sm:text-sm">
                <span className="text-emerald-400">$~/</span>
                <span>Prabhanjan</span>
                <span className="hidden rounded bg-orange-500/20 px-1.5 py-0.5 text-[10px] text-orange-300 border border-orange-500/30 sm:inline-block">
                  3D
                </span>
              </div>
              <div className="hidden max-w-[190px] truncate text-[11px] text-zinc-400 sm:block">
                {DEVELOPER_PROFILE.title}
              </div>
            </button>

            <div className="h-6 w-px bg-zinc-800 sm:h-7" />

            <div className="flex items-center gap-2">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold text-zinc-950"
                style={{ backgroundColor: currentDest.themeColor }}
              >
                0{currentDest.order}
              </span>
              <div>
                <div className="flex items-center gap-1 font-mono text-[11px] font-semibold text-white">
                  <MapPin className="h-3 w-3 shrink-0 text-orange-400" />
                  <span>{currentDest.shortLabel}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-zinc-400">
                  <div className="h-1 w-10 overflow-hidden rounded-full bg-zinc-800 sm:w-14">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-rose-500 transition-all duration-300"
                      style={{ width: `${journeyProgress}%` }}
                    />
                  </div>
                  <span className="font-mono text-emerald-400">
                    {visitedDestinations.length}/{DESTINATIONS.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Controls */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-1 rounded-2xl border border-zinc-700/80 bg-zinc-950/85 p-1.5 shadow-xl backdrop-blur-md sm:gap-1.5">
            <button
              type="button"
              onClick={() => {
                soundEffects.click();
                setShowQuickNav((prev) => !prev);
                setShowSettings(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 font-mono text-xs font-semibold transition sm:px-3 ${
                showQuickNav
                  ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md shadow-orange-500/25'
                  : 'bg-zinc-900/90 text-zinc-200 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Journey Map</span>
            </button>

            <a
              href={DEVELOPER_PROFILE.resumeUrl}
              download={DEVELOPER_PROFILE.resumeFileName}
              onClick={() => soundEffects.click()}
              aria-label="Download CV"
              title="Download CV"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900/90 px-2.5 py-1.5 font-mono text-xs font-semibold text-zinc-200 transition hover:bg-zinc-800 hover:text-white sm:px-3"
            >
              <Download className="h-3.5 w-3.5 text-orange-400" />
              <span className="hidden md:inline">CV</span>
            </a>

            <button
              type="button"
              onClick={() => {
                if (!isSoundEnabled) {
                  ambientMusic.unlock();
                }
                toggleSound();
              }}
              aria-label={isSoundEnabled ? 'Mute sound' : 'Enable sound'}
              title={isSoundEnabled ? 'Sound On' : 'Sound Off'}
              className="inline-flex items-center justify-center rounded-xl bg-zinc-900/90 p-2 text-zinc-200 transition hover:bg-zinc-800 hover:text-white"
            >
              {isSoundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-orange-400" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-zinc-400" />
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleTravelMusic}
              aria-label={
                isSoundEnabled && isMusicEnabled
                  ? 'Disable travel music'
                  : 'Enable travel music'
              }
              title={
                isSoundEnabled && isMusicEnabled
                  ? `${stageInfo.subtitle} (${stageInfo.bpm} BPM) — Click to mute`
                  : 'Travel Music Off'
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-900/90 px-2 py-2 text-zinc-200 transition hover:bg-zinc-800 hover:text-white xl:px-2.5 xl:py-1.5"
            >
              <Music
                className={`h-3.5 w-3.5 ${
                  isSoundEnabled && isMusicEnabled
                    ? musicStyle === 'rock'
                      ? 'text-orange-400'
                      : 'text-emerald-400'
                    : 'text-zinc-500'
                }`}
              />
              <span className="hidden font-mono text-[11px] font-semibold xl:inline">
                {musicStyle === 'rock' ? 'Rock' : 'Ambient'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEffects.click();
                togglePause();
              }}
              aria-label={isPaused ? 'Resume journey' : 'Pause journey'}
              title={isPaused ? 'Resume' : 'Pause'}
              className="inline-flex items-center justify-center rounded-xl bg-zinc-900/90 p-2 text-zinc-200 transition hover:bg-zinc-800 hover:text-white"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Pause className="h-3.5 w-3.5 text-amber-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEffects.click();
                setShowSettings((prev) => !prev);
                setShowQuickNav(false);
              }}
              aria-label="Scene and camera settings"
              title="Scene & Camera Settings"
              className={`inline-flex items-center justify-center rounded-xl p-2 transition ${
                showSettings
                  ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white'
                  : 'bg-zinc-900/90 text-zinc-200 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              title="Toggle Fullscreen"
              className="hidden items-center justify-center rounded-xl bg-zinc-900/90 p-2 text-zinc-200 transition hover:bg-zinc-800 hover:text-white sm:inline-flex"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={handleExitToClassic}
              aria-label="Return to classic 2D portfolio view"
              title="Classic 2D View"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900/90 px-2.5 py-1.5 font-mono text-xs font-semibold text-zinc-200 transition hover:border-orange-500/60 hover:text-orange-300"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-orange-400" />
              <span className="sm:hidden">2D</span>
              <span className="hidden sm:inline">2D View</span>
            </button>
          </div>
        </motion.header>

        {/* Quick Navigation Menu Dropdown */}
        <AnimatePresence>
          {showQuickNav && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              aria-label="Quick destination navigation"
              className="pointer-events-auto max-h-[70dvh] w-full max-w-md self-end overflow-y-auto rounded-2xl border border-zinc-700/80 bg-zinc-950/95 p-3 shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-center justify-between px-1 pb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                <span>Quick Jump</span>
                <span className="text-emerald-400">
                  {journeyProgress}% Explored
                </span>
              </div>
              <div className="grid gap-1.5 sm:grid-cols-2">
                {DESTINATIONS.map((dest) => {
                  const isCurrent = dest.id === currentDestinationId;
                  const isVisited = visitedDestinations.includes(dest.id);

                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => {
                        soundEffects.click();
                        jumpToDestination(dest.id, true);
                        setShowQuickNav(false);
                      }}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition ${
                        isCurrent
                          ? 'border-orange-500/70 bg-orange-500/15 text-white'
                          : 'border-zinc-800 bg-zinc-900/80 text-zinc-200 hover:border-zinc-600 hover:bg-zinc-800'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold text-zinc-950"
                          style={{ backgroundColor: dest.themeColor }}
                        >
                          {dest.order}
                        </span>
                        <span className="truncate font-mono font-semibold">
                          {dest.shortLabel}
                        </span>
                      </span>
                      {isVisited && (
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Camera & Quality Settings Popover */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto max-h-[70dvh] w-[min(18rem,calc(100vw-1.25rem))] space-y-4 self-end overflow-y-auto rounded-2xl border border-zinc-700/80 bg-zinc-950/95 p-4 text-xs text-zinc-200 shadow-2xl backdrop-blur-md"
            >
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-mono font-semibold text-white">
                    Graphics Quality
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.click();
                      setAutoQuality(!autoQuality);
                    }}
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                      autoQuality
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    Auto: {autoQuality ? 'On' : 'Off'}
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-1 rounded-xl bg-zinc-900 p-1">
                  {QUALITY_OPTIONS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        soundEffects.click();
                        setAutoQuality(false);
                        setQualityPreset(preset);
                      }}
                      className={`rounded-lg py-1 font-mono text-xs font-semibold capitalize transition ${
                        qualityPreset === preset
                          ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 font-mono font-semibold text-white">
                  Atmosphere Lighting
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.click();
                      setAtmosphereMood('day');
                    }}
                    className={`inline-flex items-center justify-center gap-1 rounded-xl border py-1.5 font-mono text-[11px] font-semibold transition ${
                      atmosphereMood === 'day'
                        ? 'border-orange-400 bg-orange-500/20 text-white'
                        : 'border-zinc-800 bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5 text-amber-300" />
                    Day
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.click();
                      setAtmosphereMood('golden');
                    }}
                    className={`inline-flex items-center justify-center gap-1 rounded-xl border py-1.5 font-mono text-[11px] font-semibold transition ${
                      atmosphereMood === 'golden'
                        ? 'border-orange-400 bg-orange-500/20 text-white'
                        : 'border-zinc-800 bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    <Sunset className="h-3.5 w-3.5 text-orange-400" />
                    Golden
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.click();
                      setAtmosphereMood('night');
                    }}
                    className={`inline-flex items-center justify-center gap-1 rounded-xl border py-1.5 font-mono text-[11px] font-semibold transition ${
                      atmosphereMood === 'night'
                        ? 'border-indigo-400 bg-indigo-500/20 text-white'
                        : 'border-zinc-800 bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5 text-indigo-300" />
                    Night
                  </button>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-zinc-800 pt-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-semibold text-white">
                    Camera Framing
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateCameraConfig({
                        distance: DEFAULT_CAMERA_CONFIG.distance,
                        height: DEFAULT_CAMERA_CONFIG.height,
                      })
                    }
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-orange-300 hover:text-orange-200"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>

                <label className="block">
                  <div className="flex justify-between font-mono text-[11px] text-zinc-300">
                    <span>Distance</span>
                    <span className="text-orange-300">
                      {cameraConfig.distance.toFixed(1)}m
                    </span>
                  </div>
                  <input
                    type="range"
                    min={cameraConfig.minDistance}
                    max={cameraConfig.maxDistance}
                    step={0.2}
                    value={cameraConfig.distance}
                    onChange={(e) =>
                      updateCameraConfig({ distance: Number(e.target.value) })
                    }
                    className="mt-1 w-full accent-orange-500"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between font-mono text-[11px] text-zinc-300">
                    <span>Height</span>
                    <span className="text-orange-300">
                      {cameraConfig.height.toFixed(1)}m
                    </span>
                  </div>
                  <input
                    type="range"
                    min={cameraConfig.minHeight}
                    max={cameraConfig.maxHeight}
                    step={0.2}
                    value={cameraConfig.height}
                    onChange={(e) =>
                      updateCameraConfig({ height: Number(e.target.value) })
                    }
                    className="mt-1 w-full accent-orange-500"
                  />
                </label>
              </div>

              <div className="border-t border-zinc-800 pt-3">
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-mono font-semibold text-white">
                    Travel Music
                  </span>
                  <button
                    type="button"
                    onClick={handleToggleTravelMusic}
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition ${
                      isSoundEnabled && isMusicEnabled
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {isSoundEnabled && isMusicEnabled ? 'On' : 'Off'}
                  </button>
                </div>
                <div className="mb-2 font-mono text-[10px] text-orange-300/90">
                  {stageInfo.subtitle} &middot; {stageInfo.bpm} BPM
                </div>
                <div className="mb-2 grid grid-cols-2 gap-1 rounded-xl bg-zinc-900 p-1">
                  {MUSIC_STYLE_OPTIONS.map((styleOpt) => (
                    <button
                      key={styleOpt.id}
                      type="button"
                      onClick={() => {
                        soundEffects.click();
                        ambientMusic.unlock();
                        setMusicStyle(styleOpt.id);
                      }}
                      className={`rounded-lg py-1 font-mono text-[11px] font-semibold transition ${
                        musicStyle === styleOpt.id
                          ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {styleOpt.label}
                    </button>
                  ))}
                </div>
                <label className="block">
                  <div className="mb-1 flex items-center justify-between text-[11px] text-zinc-400">
                    <span>Music Volume</span>
                    <span className="font-mono text-zinc-300">
                      {Math.round(musicVolume * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={Math.round(musicVolume * 100)}
                    onChange={(event) => {
                      ambientMusic.unlock();
                      setMusicVolume(Number(event.target.value) / 100);
                    }}
                    aria-label="Travel music volume"
                    className="h-1.5 w-full cursor-pointer accent-orange-500"
                  />
                </label>
              </div>

              <div className="border-t border-zinc-800 pt-3">
                <div className="mb-1.5 font-mono font-semibold text-white">
                  Touch Joystick Controls
                </div>
                <div className="grid grid-cols-3 gap-1 rounded-xl bg-zinc-900 p-1">
                  {TOUCH_PREF_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        soundEffects.click();
                        setTouchControlsPreference(opt);
                      }}
                      className={`rounded-lg py-1 font-mono text-xs font-semibold capitalize transition ${
                        touchControlsPreference === opt
                          ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls Hint */}
      {!showTouch && (
        <div className="flex justify-center">
          <div className="pointer-events-auto rounded-full border border-zinc-700/80 bg-zinc-950/80 px-4 py-2 text-center font-mono text-[11px] text-zinc-200 shadow-lg backdrop-blur-md sm:text-xs">
            <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-orange-300">
              W A S D
            </kbd>{' '}
            / Arrows to walk &middot;{' '}
            <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-orange-300">
              Shift
            </kbd>{' '}
            sprint &middot;{' '}
            <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-orange-300">
              E
            </kbd>{' '}
            to open stop &middot; Drag to orbit &middot; Scroll to zoom
          </div>
        </div>
      )}
    </div>
  );
}
