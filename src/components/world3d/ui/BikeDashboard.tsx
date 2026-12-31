import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bike,
  ChevronDown,
  ChevronUp,
  Flame,
  Footprints,
  Gauge,
  Lightbulb,
  Palette,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react';
import {
  BIKE_PAINT_MAP,
  BIKE_PAINT_PRESETS,
  BIKE_RIDE_MODES,
  BIKE_RIDE_SPECS,
} from '@/data/world';
import { useShouldShowTouchControls } from '@/hooks';
import { usePortfolioStore, worldRuntime } from '@/store/usePortfolioStore';
import { soundEffects } from '@/utils/sound';

const HEADLIGHT_BUTTON_STYLES = {
  off: 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white',
  low: 'border-orange-400/50 bg-orange-500/15 text-orange-200',
  high: 'border-amber-300 bg-amber-400/20 text-amber-200',
} as const;

interface LiveTelemetry {
  kmh: number;
  gear: string;
  nitroPct: number;
  isBoosting: boolean;
}

function computeGear(speed: number, maxSpeed: number): string {
  if (speed < 0.25) return 'N';
  const ratio = Math.min(1.2, speed / maxSpeed);
  const gearNum = Math.min(6, Math.max(1, Math.ceil(ratio * 5.2)));
  return String(gearNum);
}

/**
 * Interactive Sports Bike Cockpit & Telemetry Dock.
 * Polls transient `worldRuntime` every ~90ms to drive speedometer, gear, and nitro bar
 * without 60fps Zustand re-renders, while exposing all interactive bike controls.
 */
export function BikeDashboard() {
  const showTouch = useShouldShowTouchControls();
  const isPanelOpen = usePortfolioStore((state) => state.isPanelOpen);
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const isMountedOnBike = usePortfolioStore((state) => state.isMountedOnBike);
  const rideMode = usePortfolioStore((state) => state.rideMode);
  const paintId = usePortfolioStore((state) => state.paintId);
  const headlightMode = usePortfolioStore((state) => state.headlightMode);
  const signalMode = usePortfolioStore((state) => state.signalMode);
  const isUnderglowEnabled = usePortfolioStore(
    (state) => state.isUnderglowEnabled,
  );
  const isEngineAudioEnabled = usePortfolioStore(
    (state) => state.isEngineAudioEnabled,
  );
  const toggleMountBike = usePortfolioStore((state) => state.toggleMountBike);
  const setRideMode = usePortfolioStore((state) => state.setRideMode);
  const setBikePaint = usePortfolioStore((state) => state.setBikePaint);
  const cycleHeadlightMode = usePortfolioStore(
    (state) => state.cycleHeadlightMode,
  );
  const toggleSignal = usePortfolioStore((state) => state.toggleSignal);
  const toggleUnderglow = usePortfolioStore((state) => state.toggleUnderglow);
  const toggleEngineAudio = usePortfolioStore(
    (state) => state.toggleEngineAudio,
  );

  const [isExpanded, setIsExpanded] = useState(!showTouch);
  const [showPaintPicker, setShowPaintPicker] = useState(false);
  const [telemetry, setTelemetry] = useState<LiveTelemetry>({
    kmh: 0,
    gear: 'N',
    nitroPct: 100,
    isBoosting: false,
  });

  useEffect(() => {
    setIsExpanded(!showTouch);
  }, [showTouch]);

  useEffect(() => {
    if (isPanelOpen || isPaused) return undefined;

    const updateTelemetry = () => {
      const spec = BIKE_RIDE_SPECS[usePortfolioStore.getState().rideMode];
      const speed = worldRuntime.character.speed;
      const kmh = Math.round((speed / spec.maxSpeed) * spec.topDisplayKmh);
      setTelemetry({
        kmh,
        gear: computeGear(speed, spec.maxSpeed),
        nitroPct: Math.round(worldRuntime.bike.nitroLevel),
        isBoosting: worldRuntime.bike.isBoosting,
      });
    };

    updateTelemetry();
    const timer = window.setInterval(updateTelemetry, 90);
    return () => window.clearInterval(timer);
  }, [isPanelOpen, isPaused]);

  if (isPanelOpen || isPaused) {
    return null;
  }

  const paint = BIKE_PAINT_MAP[paintId];

  const handleHorn = () => {
    soundEffects.horn();
    worldRuntime.bike.hornPulseAt = performance.now();
  };

  if (!isMountedOnBike) {
    return (
      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-20 flex justify-center px-3">
        <button
          type="button"
          onClick={() => {
            soundEffects.toggleSwitch();
            toggleMountBike();
          }}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-zinc-700/80 bg-zinc-950/88 px-4 py-2 font-mono text-xs font-semibold text-zinc-200 shadow-xl backdrop-blur-md transition hover:border-orange-500/70 hover:text-white"
        >
          <Bike className="h-4 w-4 text-orange-400" />
          <span>Mount Sports Bike</span>
          <kbd className="hidden rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-orange-300 sm:inline">
            B
          </kbd>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 z-20 flex flex-col items-center gap-2 px-3 ${
        showTouch && isExpanded ? 'bottom-36' : 'bottom-3'
      }`}
    >
      {/* Livery Color Picker Popover */}
      <AnimatePresence>
        {showPaintPicker && isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-zinc-700/80 bg-zinc-950/92 px-3.5 py-2 shadow-2xl backdrop-blur-md"
          >
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Bike Paint
            </span>
            {BIKE_PAINT_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  soundEffects.toggleSwitch();
                  setBikePaint(preset.id);
                }}
                title={preset.label}
                aria-label={`Select ${preset.label} bike paint`}
                className={`flex items-center gap-1.5 rounded-xl border px-2 py-1 font-mono text-[11px] transition ${
                  paintId === preset.id
                    ? 'border-white bg-zinc-800 text-white'
                    : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500'
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-white/30"
                  style={{ backgroundColor: preset.primary }}
                />
                <span className="hidden sm:inline">{preset.label}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Bike Telemetry & Interactive Console */}
      {isExpanded ? (
        <div className="pointer-events-auto flex max-w-full flex-col gap-2 rounded-2xl border border-zinc-700/80 bg-zinc-950/90 px-3 py-2 shadow-2xl backdrop-blur-md sm:px-4">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {/* Digital Speedometer + Gear + Nitro Gauge */}
            <div className="flex items-center gap-2.5 border-r border-zinc-800 pr-2.5 sm:pr-3">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-xl font-mono text-xs font-extrabold text-zinc-950 shadow-sm"
                style={{ backgroundColor: paint.primary }}
                title={`Active Gear: ${telemetry.gear}`}
              >
                {telemetry.gear}
              </div>

              <div>
                <div className="flex items-baseline gap-1 font-mono">
                  <span className="text-base font-extrabold tabular-nums text-white sm:text-lg">
                    {telemetry.kmh}
                  </span>
                  <span className="text-[10px] text-zinc-400">km/h</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div
                    className="h-1.5 w-14 overflow-hidden rounded-full bg-zinc-800"
                    title={`Nitro Fuel: ${telemetry.nitroPct}%`}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-100 ${
                        telemetry.isBoosting
                          ? 'bg-gradient-to-r from-cyan-400 to-orange-400'
                          : 'bg-gradient-to-r from-orange-500 to-rose-500'
                      }`}
                      style={{ width: `${telemetry.nitroPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-[9px] text-zinc-400">
                    NOS
                  </span>
                </div>
              </div>
            </div>

            {/* Ride Mode Selector */}
            <div
              className="flex items-center gap-1 rounded-xl bg-zinc-900 p-0.5"
              title="Cycle Ride Mode (M)"
            >
              {BIKE_RIDE_MODES.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    soundEffects.toggleSwitch();
                    setRideMode(mode);
                  }}
                  className={`rounded-lg px-2 py-1 font-mono text-[10px] font-bold uppercase transition ${
                    rideMode === mode
                      ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {BIKE_RIDE_SPECS[mode].label}
                </button>
              ))}
            </div>

            {/* Turn Indicators & Hazard */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  soundEffects.toggleSwitch();
                  toggleSignal('left');
                }}
                title="Left Indicator (Z)"
                aria-label="Left turn signal"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border text-xs transition ${
                  signalMode === 'left' || signalMode === 'hazard'
                    ? 'animate-pulse border-amber-400 bg-amber-500/20 text-amber-300'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEffects.toggleSwitch();
                  toggleSignal('hazard');
                }}
                title="Hazard Lights (X)"
                aria-label="Hazard lights"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border text-xs transition ${
                  signalMode === 'hazard'
                    ? 'animate-pulse border-amber-400 bg-amber-500/20 text-amber-300'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                <AlertTriangle className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEffects.toggleSwitch();
                  toggleSignal('right');
                }}
                title="Right Indicator (C)"
                aria-label="Right turn signal"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border text-xs transition ${
                  signalMode === 'right' || signalMode === 'hazard'
                    ? 'animate-pulse border-amber-400 bg-amber-500/20 text-amber-300'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Interactive Bike Action Buttons */}
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onPointerDown={() => {
                  worldRuntime.bike.touchBoost = true;
                }}
                onPointerUp={() => {
                  worldRuntime.bike.touchBoost = false;
                }}
                onPointerLeave={() => {
                  worldRuntime.bike.touchBoost = false;
                }}
                onPointerCancel={() => {
                  worldRuntime.bike.touchBoost = false;
                }}
                title="Hold Nitro Boost (Space)"
                className={`inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 font-mono text-[11px] font-semibold transition ${
                  telemetry.isBoosting
                    ? 'border-cyan-400 bg-cyan-500/25 text-cyan-200'
                    : 'border-zinc-800 bg-zinc-900 text-orange-300 hover:border-orange-500/50'
                }`}
              >
                <Flame className="h-3.5 w-3.5" />
                <span>Nitro</span>
              </button>

              <button
                type="button"
                onPointerDown={() => {
                  worldRuntime.bike.touchWheelie = true;
                }}
                onPointerUp={() => {
                  worldRuntime.bike.touchWheelie = false;
                }}
                onPointerLeave={() => {
                  worldRuntime.bike.touchWheelie = false;
                }}
                onPointerCancel={() => {
                  worldRuntime.bike.touchWheelie = false;
                }}
                title="Hold Wheelie Stunt while moving (V)"
                className="inline-flex h-8 items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900 px-2.5 font-mono text-[11px] font-semibold text-zinc-200 transition hover:border-orange-500/50 hover:text-white active:border-orange-400 active:bg-orange-500/20"
              >
                <Zap className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden sm:inline">Wheelie</span>
              </button>

              <button
                type="button"
                onClick={handleHorn}
                title="Bike Horn (H)"
                aria-label="Honk bike horn"
                className="inline-flex h-8 items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900 px-2.5 font-mono text-[11px] font-semibold text-zinc-200 transition hover:border-amber-400/50 hover:text-amber-200 active:scale-95"
              >
                <Volume2 className="h-3.5 w-3.5 text-amber-400" />
                <span className="hidden md:inline">Horn</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEffects.toggleSwitch();
                  cycleHeadlightMode();
                }}
                title={`Headlight: ${headlightMode.toUpperCase()} (L)`}
                className={`inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 font-mono text-[11px] font-semibold capitalize transition ${
                  HEADLIGHT_BUTTON_STYLES[headlightMode]
                }`}
              >
                <Lightbulb className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{headlightMode}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEffects.toggleSwitch();
                  toggleUnderglow();
                }}
                title="Toggle Neon Underglow (U)"
                aria-label="Toggle neon underglow"
                className={`inline-flex h-8 items-center gap-1 rounded-xl border px-2 font-mono text-[11px] font-semibold transition ${
                  isUnderglowEnabled
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">Glow</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEffects.toggleSwitch();
                  toggleEngineAudio();
                }}
                title="Toggle Bike Engine Sound"
                aria-label="Toggle bike engine sound"
                className={`inline-flex h-8 items-center gap-1 rounded-xl border px-2 font-mono text-[11px] font-semibold transition ${
                  isEngineAudioEnabled
                    ? 'border-orange-400/50 bg-orange-500/15 text-orange-300'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                <Gauge className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">Rev</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEffects.click();
                  setShowPaintPicker((prev) => !prev);
                }}
                title="Customize Bike Color"
                aria-label="Customize bike paint color"
                className={`inline-flex h-8 items-center gap-1 rounded-xl border px-2 font-mono text-[11px] font-semibold transition ${
                  showPaintPicker
                    ? 'border-white bg-zinc-800 text-white'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-600'
                }`}
              >
                <Palette className="h-3.5 w-3.5" style={{ color: paint.accent }} />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEffects.toggleSwitch();
                  toggleMountBike();
                }}
                title="Dismount & Walk on Foot (B)"
                aria-label="Walk on foot"
                className="inline-flex h-8 items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900 px-2 font-mono text-[11px] font-semibold text-zinc-300 transition hover:border-zinc-600 hover:text-white"
              >
                <Footprints className="h-3.5 w-3.5 text-zinc-400" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEffects.click();
                  setShowPaintPicker(false);
                  setIsExpanded(false);
                }}
                title="Minimize Bike Dock"
                aria-label="Minimize bike controls"
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-400 transition hover:text-white"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {!showTouch && (
            <div className="hidden border-t border-zinc-800/80 pt-1 text-center font-mono text-[10px] text-zinc-400 md:block">
              <kbd className="rounded bg-zinc-800 px-1 text-orange-300">WASD</kbd> Ride &middot;{' '}
              <kbd className="rounded bg-zinc-800 px-1 text-orange-300">Space</kbd> Nitro &middot;{' '}
              <kbd className="rounded bg-zinc-800 px-1 text-orange-300">V</kbd> Wheelie &middot;{' '}
              <kbd className="rounded bg-zinc-800 px-1 text-orange-300">H</kbd> Horn &middot;{' '}
              <kbd className="rounded bg-zinc-800 px-1 text-orange-300">L</kbd> Lights &middot;{' '}
              <kbd className="rounded bg-zinc-800 px-1 text-orange-300">Z/X/C</kbd> Signals &middot;{' '}
              <kbd className="rounded bg-zinc-800 px-1 text-orange-300">U</kbd> Glow &middot;{' '}
              <kbd className="rounded bg-zinc-800 px-1 text-orange-300">M</kbd> Mode &middot;{' '}
              <kbd className="rounded bg-zinc-800 px-1 text-orange-300">E</kbd> Open Stop
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            soundEffects.click();
            setIsExpanded(true);
          }}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-zinc-700/80 bg-zinc-950/88 px-3.5 py-2 font-mono text-xs font-semibold text-white shadow-xl backdrop-blur-md transition hover:border-orange-500/70"
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: paint.primary }}
          />
          <span className="tabular-nums font-bold">{telemetry.kmh} km/h</span>
          <span className="text-[10px] uppercase text-orange-400">
            {BIKE_RIDE_SPECS[rideMode].label}
          </span>
          <ChevronUp className="h-3.5 w-3.5 text-zinc-400" />
        </button>
      )}
    </div>
  );
}
