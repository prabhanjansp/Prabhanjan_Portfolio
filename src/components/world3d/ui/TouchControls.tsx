import { AnimatePresence, motion } from 'framer-motion';
import { Hand } from 'lucide-react';
import { DESTINATION_MAP } from '@/data/world';
import { useShouldShowTouchControls } from '@/hooks';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { soundEffects } from '@/utils/sound';
import { VirtualJoystick } from './VirtualJoystick';

export function TouchControls() {
  const showTouch = useShouldShowTouchControls();
  const isPanelOpen = usePortfolioStore((state) => state.isPanelOpen);
  const isPaused = usePortfolioStore((state) => state.isPaused);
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
          Move
        </span>
      </div>

      {/* Right-hand Dedicated Touch Interact Button */}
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
  );
}
