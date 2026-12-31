import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Hand, Volume2, Zap } from 'lucide-react';
import { DESTINATION_MAP } from '@/data/world';
import { useShouldShowTouchControls } from '@/hooks';
import { usePortfolioStore, worldRuntime } from '@/store/usePortfolioStore';
import { soundEffects } from '@/utils/sound';
import { VirtualJoystick } from './VirtualJoystick';

export function TouchControls() {
  const showTouch = useShouldShowTouchControls();
  const isPanelOpen = usePortfolioStore((state) => state.isPanelOpen);
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const isMountedOnBike = usePortfolioStore((state) => state.isMountedOnBike);
  const nearbyDestinationId = usePortfolioStore(
    (state) => state.nearbyDestinationId,
  );
  const openPanel = usePortfolioStore((state) => state.openPanel);

  if (!showTouch || isPanelOpen || isPaused) {
    return null;
  }

  const nearbyDest = nearbyDestinationId
    ? DESTINATION_MAP[nearbyDestinationId]
    : null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-20 flex items-end justify-between px-4 sm:bottom-6 sm:px-8">
      {/* Left-hand Virtual Movement Joystick */}
      <div className="flex flex-col items-center gap-1.5">
        <VirtualJoystick />
        <span className="rounded-full border border-zinc-800 bg-zinc-950/75 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-300 backdrop-blur-sm">
          {isMountedOnBike ? 'Steer / Ride' : 'Move'}
        </span>
      </div>

      {/* Right-hand Bike Stunt Controls + Station Interact */}
      <div className="flex flex-col items-end gap-2">
        {isMountedOnBike && (
          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                soundEffects.horn();
                worldRuntime.bike.hornPulseAt = performance.now();
              }}
              aria-label="Honk bike horn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-700/90 bg-zinc-950/90 text-amber-400 shadow-lg backdrop-blur-md active:scale-90"
            >
              <Volume2 className="h-4 w-4" />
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
              aria-label="Hold wheelie"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-700/90 bg-zinc-950/90 text-amber-300 shadow-lg backdrop-blur-md active:scale-90 active:border-amber-400"
            >
              <Zap className="h-4 w-4" />
            </button>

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
              aria-label="Hold nitro boost"
              className="flex h-10 items-center gap-1 rounded-xl border border-orange-500/60 bg-gradient-to-r from-orange-500 to-rose-500 px-3 font-mono text-[11px] font-bold text-white shadow-lg shadow-orange-500/25 active:scale-95"
            >
              <Flame className="h-3.5 w-3.5" />
              <span>NOS</span>
            </button>
          </div>
        )}

        <AnimatePresence>
          {nearbyDest && (
            <motion.button
              key={nearbyDest.id}
              type="button"
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                soundEffects.click();
                openPanel(nearbyDest.id);
              }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-zinc-700/90 bg-zinc-950/90 px-3.5 py-3 text-left shadow-2xl backdrop-blur-md active:scale-95 sm:px-4 sm:py-3.5"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-zinc-950 shadow-sm sm:h-10 sm:w-10"
                style={{ backgroundColor: nearbyDest.themeColor }}
              >
                <Hand className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-400">
                  Interact
                </div>
                <div className="text-xs font-bold text-white">
                  {nearbyDest.shortLabel}
                </div>
              </div>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
